// Keeps a local backup of every contact message in server/data/messages.json,
// so nothing is lost even if Gmail is not configured or sending fails.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const FILE = join(dirname(fileURLToPath(import.meta.url)), "../../data/messages.json");
let queue = Promise.resolve();

async function readAll() {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

export function saveMessage(entry) {
  const record = { id: randomUUID(), receivedAt: new Date().toISOString(), ...entry };
  // Serialise writes so concurrent requests never corrupt the file
  queue = queue.then(async () => {
    await mkdir(dirname(FILE), { recursive: true });
    const all = await readAll();
    all.push(record);
    await writeFile(FILE, JSON.stringify(all.slice(-500), null, 2));
  });
  return queue.then(() => record);
}

export function updateMessage(id, patch) {
  queue = queue.then(async () => {
    const all = await readAll();
    const i = all.findIndex((m) => m.id === id);
    if (i >= 0) {
      all[i] = { ...all[i], ...patch };
      await writeFile(FILE, JSON.stringify(all, null, 2));
    }
  });
  return queue;
}
