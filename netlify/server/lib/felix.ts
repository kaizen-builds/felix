import { randomInt } from "node:crypto";
import { read, write } from "./store.ts";
import { publish, subscribe } from "./hub.ts";
import { allow, blocked, record } from "./limits.ts";
import { HttpError, b64url, sha, safeEqual, json, readJson } from "./util.ts";

const MIN = 60_000;
const HOUR = 60 * MIN;
export const MAX_PEOPLE = 50;
const MAX_MSGS = 60;

export type Msg = { by: "santa" | "giftee"; text: string; at: number };
export type Person = { id: string; name: string; token: string; giftee: string; openedAt?: number; wish: string; wishAt?: number };
export type Group = {
  id: string; title: string; budget: string; date: string; note: string;
  adminHash: string; people: Person[]; rules: [string, string][];
  threads: Record<string, Msg[]>; // key: the santa's person id
  createdAt: number;
  demo?: { human: string };
};

const getGroup = (id: string) => read<Group>("group:" + id);
const putGroup = (g: Group) => write("group:" + g.id, g);
const envIndex = (token: string) => read<{ g: string; p: string }>("env:" + sha(token));
const putEnv = (token: string, g: string, p: string) => write("env:" + sha(token), { g, p });

/* ---------- text in ---------- */
const INVISIBLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F​-‏‪-‮⁠-⁩﻿]/g;
const LINKISH = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|app|xyz|ru|ly|me|co|link|site|top|info|biz|shop)\b)/i;
export function clean(v: unknown, max: number, what: string, o: { required?: boolean; multiline?: boolean; links?: boolean } = {}): string {
  if (v === undefined || v === null) v = "";
  if (typeof v !== "string") throw new HttpError(400, what + " should be text.");
  let s = v.normalize("NFC").replace(INVISIBLE, "");
  s = o.multiline ? s.replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim() : s.replace(/\s+/g, " ").trim();
  if (o.required && !s) throw new HttpError(400, what + " is empty.");
  if ([...s].length > max) throw new HttpError(400, what + " is too long (" + max + " characters max).");
  if (!o.links && LINKISH.test(s)) throw new HttpError(400, "Links aren't allowed in " + what.toLowerCase() + ". Describe it in words instead.");
  return s;
}

/* ---------- the draw ---------- */
// Everyone gets someone, nobody gets themselves, nobody gets someone a rule forbids.
// It also avoids two people drawing each other when it can, so it doesn't feel like a swap.
export function draw(ids: string[], rules: [string, string][]): Record<string, string> | null {
  const banned = new Set<string>();
  for (const [a, b] of rules) { banned.add(a + ">" + b); banned.add(b + ">" + a); }
  const ok = (a: string, b: string) => a !== b && !banned.has(a + ">" + b);
  for (const avoidPairs of [true, false]) {
    for (let attempt = 0; attempt < 400; attempt++) {
      const order = [...ids];
      for (let i = order.length - 1; i > 0; i--) { const j = randomInt(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
      const out: Record<string, string> = {};
      const taken = new Set<string>();
      const go = (k: number): boolean => {
        if (k === order.length) return true;
        const a = order[k];
        const cands = ids.filter((b) => !taken.has(b) && ok(a, b) && !(avoidPairs && ids.length > 2 && out[b] === a));
        for (let i = cands.length - 1; i > 0; i--) { const j = randomInt(i + 1); [cands[i], cands[j]] = [cands[j], cands[i]]; }
        for (const b of cands) {
          out[a] = b; taken.add(b);
          if (go(k + 1)) return true;
          taken.delete(b); delete out[a];
        }
        return false;
      };
      if (go(0)) return out;
      if (ids.length <= 8) break; // small groups: one full search per mode is exhaustive
    }
  }
  return null;
}

/* ---------- views ---------- */
// The organizer sees who has opened, never who drew whom.
function adminView(g: Group) {
  return {
    id: g.id, title: g.title, budget: g.budget, date: g.date, note: g.note,
    people: g.people.map((p) => ({ id: p.id, name: p.name, token: p.token, opened: !!p.openedAt, openedAt: p.openedAt || null, wished: !!p.wish })),
    rules: g.rules.map(([a, b]) => [g.people.find((p) => p.id === a)?.name, g.people.find((p) => p.id === b)?.name]),
  };
}
const santaOf = (g: Group, p: Person) => g.people.find((x) => x.giftee === p.id)!;
function envView(g: Group, me: Person) {
  const giftee = g.people.find((x) => x.id === me.giftee)!;
  const santa = santaOf(g, me);
  return {
    title: g.title, budget: g.budget, date: g.date, note: g.note, count: g.people.length,
    me: { name: me.name, wish: me.wish, opened: !!me.openedAt },
    giftee: me.openedAt ? { name: giftee.name, wish: giftee.wish } : null,
    asSanta: me.openedAt ? g.threads[me.id] || [] : [],
    fromSanta: g.threads[santa.id] || [],
    opened: g.people.filter((p) => p.openedAt).length,
  };
}
const pushTo = (g: Group, p: Person) => publish("p:" + p.id, "state", envView(g, p));
const pushAdmin = (g: Group) => publish("g:" + g.id, "state", adminView(g));

async function byToken(token: string, ip: string) {
  if (blocked("bad:" + ip, 15, 10 * MIN)) throw new HttpError(429, "Too many tries. Wait a few minutes.");
  const idx = /^[A-Za-z0-9_-]{16,40}$/.test(token) ? await envIndex(token) : null;
  const g = idx ? await getGroup(idx.g) : null;
  const p = g?.people.find((x) => x.id === idx!.p);
  if (!g || !p || !safeEqual(p.token, token)) {
    record("bad:" + ip);
    throw new HttpError(404, "This envelope link doesn't match anything. Check you copied all of it.");
  }
  return { g, p };
}
function admin(g: Group, req: Request) {
  const k = req.headers.get("x-key") || "";
  if (k.length < 20 || k.length > 100 || !safeEqual(sha(k), g.adminHash)) throw new HttpError(403, "Only the organizer can see this page.");
}

/* ---------- http ---------- */
export async function felixRoute(req: Request, path: string, method: string, ip: string): Promise<Response | null> {
  let m: RegExpMatchArray | null;

  if (method === "POST" && path === "/api/groups") {
    if (!allow("mk:" + ip, 15, HOUR)) throw new HttpError(429, "That's a lot of groups. Try again in a little while.");
    const raw = await readJson(req, 24_000);
    const title = clean(raw.title, 40, "The group name") || "Secret Santa";
    const budget = clean(raw.budget, 24, "The budget");
    const date = clean(raw.date, 40, "The date");
    const note = clean(raw.note, 240, "The note", { multiline: true });
    if (!Array.isArray(raw.names)) throw new HttpError(400, "Add everyone's names.");
    const names = raw.names.map((n: unknown) => clean(n, 24, "A name", { required: true }));
    if (names.length < 3) throw new HttpError(400, "Secret Santa needs at least 3 people.");
    if (names.length > MAX_PEOPLE) throw new HttpError(400, "That's more than " + MAX_PEOPLE + " people. Split into smaller groups.");
    const seen = new Set<string>();
    for (const n of names) {
      const k = n.toLowerCase();
      if (seen.has(k)) throw new HttpError(400, n + " is on the list twice. Add a last initial to tell them apart.");
      seen.add(k);
    }
    const people: Person[] = names.map((name: string) => ({ id: b64url(6), name, token: b64url(18), giftee: "", wish: "" }));
    const byName = (n: unknown) => people.find((p) => p.name.toLowerCase() === String(n || "").toLowerCase());
    const rules: [string, string][] = [];
    if (raw.rules !== undefined && !Array.isArray(raw.rules)) throw new HttpError(400, "The rules couldn't be read.");
    for (const r of (raw.rules || []).slice(0, 60)) {
      if (!Array.isArray(r) || r.length !== 2) throw new HttpError(400, "The rules couldn't be read.");
      const a = byName(r[0]), b = byName(r[1]);
      if (!a || !b) throw new HttpError(400, "A rule names someone who isn't on the list.");
      if (a === b) continue;
      rules.push([a.id, b.id]);
    }
    const pairs = draw(people.map((p) => p.id), rules);
    if (!pairs) throw new HttpError(400, "Those rules make a draw impossible. Remove a rule or add more people.");
    people.forEach((p) => (p.giftee = pairs[p.id]));
    const key = b64url(24);
    const g: Group = { id: b64url(9), title, budget, date, note, adminHash: sha(key), people, rules, threads: {}, createdAt: Date.now() };
    await putGroup(g);
    for (const p of people) await putEnv(p.token, g.id, p.id);
    return json({ id: g.id, key }, 201);
  }

  if ((m = path.match(/^\/api\/groups\/([A-Za-z0-9_-]{8,20})(\/events)?$/)) && method === "GET") {
    const g = await getGroup(m[1]);
    if (!g) throw new HttpError(404, "This group doesn't exist.");
    admin(g, req);
    if (m[2]) return subscribe("g:" + g.id, req, { event: "state", data: adminView(g) });
    return json(adminView(g));
  }

  if (method === "POST" && path === "/api/demo") {
    if (!allow("demo:" + ip, 20, HOUR)) throw new HttpError(429, "That's a lot of demos. Try again in a little while.");
    const raw = await readJson(req);
    const me = clean(raw.name, 24, "Your name") || "You";
    const friends = DEMO_FRIENDS.filter((n) => n.toLowerCase() !== me.toLowerCase()).slice(0, 5);
    const people: Person[] = [me, ...friends].map((name) => ({ id: b64url(6), name, token: b64url(18), giftee: "", wish: "" }));
    const pairs = draw(people.map((p) => p.id), [])!;
    people.forEach((p) => (p.giftee = pairs[p.id]));
    const key = b64url(24);
    const g: Group = { id: b64url(9), title: "Demo Secret Santa", budget: "$25", date: "Dec 24", note: "Something homemade counts double.", adminHash: sha(key), people, rules: [], threads: {}, createdAt: Date.now(), demo: { human: people[0].id } };
    await putGroup(g);
    for (const p of people) await putEnv(p.token, g.id, p.id);
    demoStart(g);
    return json({ id: g.id, key, token: people[0].token }, 201);
  }

  if (!(m = path.match(/^\/api\/e\/([A-Za-z0-9_-]{16,40})\/(events|open|wish|ask|reply)$/))) return null;
  const { g, p } = await byToken(m[1], ip);
  const act = m[2];

  if (act === "events" && method === "GET") {
    if (!allow("ev:" + ip, 120, 10 * MIN)) throw new HttpError(429, "Too many connections.");
    return subscribe("p:" + p.id, req, { event: "state", data: envView(g, p) });
  }
  if (method !== "POST" && method !== "PUT") throw new HttpError(405, "Not allowed.");
  if (!allow("act:" + p.id, 90, HOUR)) throw new HttpError(429, "Slow down a little.");

  if (act === "open") {
    if (!p.openedAt) {
      p.openedAt = Date.now();
      await putGroup(g);
      pushAdmin(g);
      publish("g:" + g.id, "opened", { name: p.name });
      for (const x of g.people) if (x.openedAt && x !== p) pushTo(g, x); // "opened" count
      if (g.demo && g.demo.human === p.id) demoAfterOpen(g, p);
    }
    pushTo(g, p);
    return json(envView(g, p));
  }
  if (act === "wish") {
    p.wish = clean((await readJson(req)).text, 400, "Your wishlist", { multiline: true });
    p.wishAt = Date.now();
    await putGroup(g);
    pushTo(g, p);
    pushTo(g, santaOf(g, p)); // your Santa sees it live
    pushAdmin(g);
    return json({ ok: true });
  }
  if (act === "ask" || act === "reply") {
    const text = clean((await readJson(req)).text, 240, "Your message", { required: true, multiline: true });
    // ask: I'm the Santa writing to my giftee. reply: I'm the giftee writing back to my Santa.
    if (act === "ask" && !p.openedAt) throw new HttpError(409, "Open your envelope first.");
    const santa = act === "ask" ? p : santaOf(g, p);
    const giftee = act === "ask" ? g.people.find((x) => x.id === p.giftee)! : p;
    const t = (g.threads[santa.id] ||= []);
    if (act === "reply" && !t.length) throw new HttpError(409, "Your Secret Santa hasn't written to you yet.");
    if (t.length >= MAX_MSGS) throw new HttpError(409, "This conversation is full. Time to go shopping!");
    t.push({ by: act === "ask" ? "santa" : "giftee", text, at: Date.now() });
    await putGroup(g);
    pushTo(g, santa);
    pushTo(g, giftee);
    publish("p:" + (act === "ask" ? giftee.id : santa.id), "note", { from: act === "ask" ? "santa" : "giftee" });
    if (g.demo) demoRespond(g, act, text, t);
    return json({ ok: true });
  }
  return null;
}

export async function envelopeMeta(token: string, ip: string) {
  const { g, p } = await byToken(token, ip);
  return { name: p.name, title: g.title };
}

/* ---------- demo: pretend friends, played by the server ---------- */
// Someone trying Felix alone (a judge, say) gets a group of five friends who open their envelopes,
// write wishlists and answer anonymous questions live, from timers on this long-running server.
const DEMO_FRIENDS = ["Maya", "Leo", "Priya", "Sam", "Noah", "Ines"];
const WISHES = [
  "Cozy socks, a good mystery novel, anything lemon-flavoured. No more mugs please!",
  "Plants! Or a nice notebook. Size M if it's clothes.",
  "Board games, dark chocolate, fun stickers for my laptop.",
  "Something for my coffee corner, or warm gloves. I'm always cold.",
  "Candles, hot sauce, or a 1000-piece puzzle.",
  "Anything handmade makes my day. Also: green is my colour.",
];
function answerFor(q: string): string {
  const t = q.toLowerCase();
  if (/tea|coffee/.test(t)) return "Coffee, always. Strong, no sugar.";
  if (/size|wear|shirt|shoe/.test(t)) return "Medium for tops, and I'm a 42 in shoes.";
  if (/colou?r/.test(t)) return "Green, or anything dark. Never neon!";
  if (/book|read/.test(t)) return "Yes! I love a good mystery.";
  if (/chocolate|sweet|snack|food|eat/.test(t)) return "Dark chocolate, the darker the better.";
  if (/music|song|band/.test(t)) return "Old soul and anything with a saxophone.";
  return ["Ooh, good question. Something cozy would be perfect!", "Honestly, surprise me 😄", "I've been wanting new headphones, if that helps.", "Anything I can use every day. I'm practical like that."][randomInt(4)];
}
const later = (ms: number, fn: () => Promise<void> | void) => setTimeout(() => Promise.resolve(fn()).catch((e) => console.error("demo", e)), ms);
async function save(g: Group) {
  await putGroup(g);
  pushAdmin(g);
  for (const x of g.people) pushTo(g, x);
}
function demoStart(g: Group) {
  const bots = g.people.filter((p) => p.id !== g.demo!.human);
  // Friends open their envelopes one by one over the first half minute.
  let at = 3000;
  for (const b of bots) {
    at += 2500 + randomInt(4500);
    later(at, async () => {
      if (b.openedAt) return;
      b.openedAt = Date.now();
      publish("g:" + g.id, "opened", { name: b.name });
      await save(g);
    });
    // Most of them write a wishlist a little after.
    if (randomInt(100) < 75) later(at + 4000 + randomInt(9000), async () => {
      if (b.wish) return;
      b.wish = WISHES[randomInt(WISHES.length)];
      b.wishAt = Date.now();
      await save(g);
    });
  }
}
function demoAfterOpen(g: Group, me: Person) {
  const giftee = g.people.find((x) => x.id === me.giftee)!;
  const santa = g.people.find((x) => x.giftee === me.id)!;
  // The person you drew writes their wishlist while you watch.
  later(5000, async () => {
    if (!giftee.wish) { giftee.wish = WISHES[randomInt(WISHES.length)]; giftee.wishAt = Date.now(); await save(g); }
  });
  // And your own Secret Santa sends you a mystery note.
  later(11000, async () => {
    const t = (g.threads[santa.id] ||= []);
    if (t.length) return;
    t.push({ by: "santa", text: "Hi! It's your Secret Santa 🤫 Quick question: something useful, or something fun?", at: Date.now() });
    await save(g);
    publish("p:" + me.id, "note", { from: "santa" });
  });
}
function demoRespond(g: Group, act: string, text: string, thread: Msg[]) {
  const human = g.demo!.human;
  if (act === "ask") {
    // You asked the person you drew; they answer, without knowing it was you.
    if (thread.filter((m) => m.by === "giftee").length >= 6) return;
    later(2500 + randomInt(2500), async () => {
      thread.push({ by: "giftee", text: answerFor(text), at: Date.now() });
      await save(g);
      publish("p:" + human, "note", { from: "giftee" });
    });
  } else {
    // You replied to your Secret Santa; they reply once more.
    if (thread.filter((m) => m.by === "santa").length >= 2) return;
    later(3000 + randomInt(2000), async () => {
      thread.push({ by: "santa", text: "Noted 😉 You'll find out on the day.", at: Date.now() });
      await save(g);
      publish("p:" + human, "note", { from: "santa" });
    });
  }
}
