// End to end: an organizer sets up 5 people with one rule, everyone opens their envelope,
// wishlists and anonymous notes travel live.
import { createRequire } from "node:module";
const require = createRequire("/opt/npm-tools/node_modules/");
const { chromium } = require("playwright");
const B = process.env.BASE || "http://localhost:8877";
const browser = await chromium.launch();
const errors = [];
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const mk = async (name, vp = { width: 390, height: 844 }) => {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) errors.push(name + ": " + m.text()); });
  page.on("pageerror", (e) => errors.push(name + " PAGEERROR: " + e.message));
  return page;
};
const shot = (p, n, full = false) => p.screenshot({ path: "/tmp/fx/" + n + ".png", fullPage: full });

const org = await mk("organizer");
await org.goto(B + "/");
await shot(org, "landing", true);
await org.click("#seal");
await org.waitForTimeout(1700);
await shot(org, "landing-open");
await org.fill("#title", "Family Christmas 2026");
for (const n of ["Sam", "Alex", "Mia", "Noah"]) { await org.fill("#nm", n); await org.press("#nm", "Enter"); }
await org.fill("#nm", "Lena");
await org.click("#add");
ok((await org.locator(".chip").count()) === 5, "5 names added as chips");
await org.click("#rulebox summary");
await org.click("#addrule");
ok((await org.inputValue(".rule select >> nth=0")) === "Sam" && (await org.inputValue(".rule select >> nth=1")) === "Alex", "a rule: Sam and Alex won't draw each other");
await org.fill("#budget", "$25");
await org.fill("#date", "Dec 24, at our place");
await org.fill("#note", "Something homemade counts double.");
await shot(org, "form", true);
await org.click("#go");
await org.waitForURL(/\/o\//);
await org.waitForFunction(() => S && S.people.length === 5);
ok(true, "organizer lands on the live board");
const people = await org.evaluate(() => S.people.map((p) => ({ name: p.name, token: p.token })));
const raw = await org.evaluate(() => JSON.stringify(S));
ok(!/giftee/.test(raw), "organizer's data never says who drew whom");
await shot(org, "board-start", true);

const pages = {};
for (const p of people) {
  const pg = await mk(p.name);
  await pg.goto(B + "/e/" + p.token);
  pages[p.name] = pg;
}
await shot(pages.Sam, "envelope-sealed");
await pages.Sam.click("#seal");
await pages.Sam.waitForTimeout(700);
await shot(pages.Sam, "envelope-opening");
await pages.Sam.waitForSelector("#reveal:not([hidden])");
await pages.Sam.waitForTimeout(1700);
await shot(pages.Sam, "letter");
await org.waitForFunction(() => S.people.find((p) => p.name === "Sam").opened);
ok(true, "the organizer sees Sam open hers, live");
const got = {};
for (const p of people) {
  const pg = pages[p.name];
  if (p.name !== "Sam") { await pg.click("#seal"); await pg.waitForSelector("#reveal:not([hidden])"); }
  got[p.name] = await pg.textContent("#giftee");
}
ok(Object.entries(got).every(([a, b]) => a !== b), "nobody drew themselves");
ok(new Set(Object.values(got)).size === 5, "everyone is someone's giftee exactly once");
ok(got.Sam !== "Alex" && got.Alex !== "Sam", "the rule held: Sam and Alex didn't draw each other");
await org.waitForFunction(() => S.people.every((p) => p.opened));
ok((await org.textContent("#ph")).includes("Every envelope is open"), "board shows every envelope open");
await shot(org, "board-done", true);

// Wishlist travels to the Santa live
const santaOfMia = Object.keys(got).find((k) => got[k] === "Mia");
await pages.Mia.fill("#wisht", "Size M. Anything with lemons. No more mugs please!");
await pages[santaOfMia].waitForFunction(() => /lemons/.test(document.querySelector("#twbody").textContent), null, { timeout: 5000 });
ok(true, "Mia's wishlist appears on her Santa's page as she types (" + santaOfMia + ")");
// Anonymous question and reply
await pages[santaOfMia].fill("#askt", "Tea or coffee?");
await pages[santaOfMia].click("#askf button");
await pages.Mia.waitForSelector("#fromsanta:not([hidden])");
ok((await pages.Mia.textContent("#fs")).includes("Tea or coffee?"), "Mia gets the question");
ok(!(await pages.Mia.textContent("#fs")).includes(santaOfMia), "and it doesn't say who asked");
await pages.Mia.fill("#replyt", "Coffee, always ☕");
await pages.Mia.click("#replyf button");
await pages[santaOfMia].waitForFunction(() => /Coffee, always/.test(document.querySelector("#ask").textContent));
ok(true, "Mia's reply reaches her Santa");
await pages[santaOfMia].waitForTimeout(300);
await shot(pages[santaOfMia], "santa-full", true);
await shot(pages.Mia, "mia-full", true);
await pages.Sam.reload();
await pages.Sam.waitForSelector("#reveal:not([hidden])");
ok((await pages.Sam.textContent("#giftee")) === got.Sam, "reopening the link shows the same name, no re-draw");

const bad = await (await fetch(B + "/e/xxxxxxxxxxxxxxxxxxxxxxxx")).status;
ok(bad === 404, "a made-up envelope link shows a friendly 404");
ok(errors.length === 0, "no console errors" + (errors.length ? ": " + errors.slice(0, 4).join(" | ") : ""));
await browser.close();
