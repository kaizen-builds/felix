import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

interface Backend {
  get(key: string): Promise<any | null>;
  set(key: string, value: any): Promise<void>;
  name: string;
}

class FileBackend implements Backend {
  name = "file";
  private data: Record<string, any> = {};
  private loaded = false;
  private timer: any;
  constructor(private path: string) {}
  private async load() {
    if (this.loaded) return;
    this.loaded = true;
    try {
      this.data = JSON.parse(await readFile(this.path, "utf8"));
    } catch {
      this.data = {};
    }
  }
  async get(key: string) {
    await this.load();
    return this.data[key] ?? null;
  }
  async set(key: string, value: any) {
    await this.load();
    this.data[key] = value;
    clearTimeout(this.timer);
    this.timer = setTimeout(async () => {
      try {
        await mkdir(dirname(this.path), { recursive: true });
        await writeFile(this.path, JSON.stringify(this.data));
      } catch {}
    }, 150);
  }
}

class BlobBackend implements Backend {
  name = "blobs";
  constructor(private store: any) {}
  async get(key: string) {
    return (await this.store.get(key, { type: "json" })) ?? null;
  }
  async set(key: string, value: any) {
    await this.store.setJSON(key, value);
  }
}

let backendPromise: Promise<Backend> | null = null;

async function pickBackend(): Promise<Backend> {
  try {
    // The package is declared in package.json; Netlify installs it at build time.
    const mod: any = await import("@netlify/blobs");
    const store = mod.getStore({ name: "felix", consistency: "strong" });
    await store.get("__probe");
    return new BlobBackend(store);
  } catch {
    return new FileBackend(process.env.FELIX_DATA || ".data/db.json");
  }
}

const backend = () => (backendPromise ??= pickBackend());

// Memory cache in front: the server stays alive between requests, so hot reads never leave the process.
const cache = new Map<string, any>();

async function read<T>(key: string): Promise<T | null> {
  if (cache.has(key)) return cache.get(key);
  const v = await (await backend()).get(key);
  if (v) cache.set(key, v);
  return v;
}

async function write(key: string, value: any) {
  cache.set(key, value);
  await (await backend()).set(key, value);
}

export const backendName = async () => (await backend()).name;


export { read, write };
