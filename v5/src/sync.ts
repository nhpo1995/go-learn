import {
  delMany,
  entries,
  get,
  set,
  createStore,
  promisifyRequest,
} from "idb-keyval";
import type { Data } from "./Lab";

export const startCommand = /Windows/i.test(navigator.userAgent)
  ? ".\\start.ps1"
  : "go -C sync-server run .";
export const origin = "http://127.0.0.1:47831";
export const enabled = location.origin === origin;
export const profile = "golearn:v6:profile";
type Edit = { Key: string; Base: Data; Changes: Data };
export type Conflict = { Key: string; Field: string; Choices: string[] };
type Snapshot = {
  Data: Record<string, Data> | null;
  Busy: boolean;
  Dirty: boolean;
  Last: string;
  Problem: string;
  Conflicts: Conflict[] | null;
};
let current: Snapshot = {
  Data: {},
  Busy: false,
  Dirty: false,
  Last: "",
  Problem: "",
  Conflicts: [],
};
let message = "";
let pending = false;
let revision = 0;
const listeners = new Set<() => void>();
function notify() {
  revision++;
  for (const fn of listeners) fn();
}
export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function version() {
  return revision;
}
export function status() {
  return { current, message, pending };
}
export const lastRoute = () => current.Data?.[profile]?.route;
const prefix = "sync-outbox:";
const delivery = "sync-delivery:";
const tab = enabled ? crypto.randomUUID() : "";
const store = createStore("keyval-store", "keyval");
let generation = 0;
const unsent = new Map<string, Edit>();
function extend(edit: Edit, base: Data, changes: Data) {
  for (const [k, v] of Object.entries(changes)) {
    if (!(k in edit.Changes) && k in base) edit.Base[k] = base[k];
    edit.Changes[k] = v;
  }
}
// Claim a stable batch in one transaction. Other tabs may keep writing
// while this batch is sent, without an old acknowledgement erasing it.
async function claim() {
  return store("readwrite", async (db) => {
    const done = promisifyRequest(db.transaction);
    const keys = await promisifyRequest(db.getAllKeys());
    const pending = keys.filter(
      (k) => typeof k === "string" && k.startsWith(prefix),
    );
    const items = await Promise.all(
      pending.map((k) => promisifyRequest<Edit>(db.get(k))),
    );
    pending.forEach((key, i) => {
      db.delete(key);
      db.put(items[i], delivery + Date.now() + "-" + crypto.randomUUID());
    });
    await done;
  });
}
const saved = new Map<string, Data>();
let writes = Promise.resolve();
let timer = 0;
let failedWrite = false;
async function api(path: string, body: object = {}): Promise<Snapshot> {
  const res = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-GoLearn": "6.1" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok)
    throw Error(
      "Lỗi lưu dữ liệu. Kiểm tra dung lượng hoặc tải lại để xem xung đột.",
    );
  return res.json();
}

// Rotate the outbox before sending so that an acknowledgement can never
// delete edits made while the request was in flight.
async function drain(force: boolean) {
  await writes;
  await navigator.locks.request("golearn-flush", async () => {
    const before = generation;
    await claim();
    const items = (await entries<string, Edit>())
      .filter(([key]) => typeof key === "string" && key.startsWith(delivery))
      .sort(([a], [b]) => a.localeCompare(b));
    if (items.length) {
      await api("edit", { Edits: items.map(([, edit]) => edit) });
      await delMany(items.map(([id]) => id));
    }
    if (before === generation) unsent.clear();
    if (force || (items.length && !generation)) await api("sync");
    current = await api("state");
    pending = before !== generation;
    if (!failedWrite) message = "";
    notify();
  });
}
let chain = Promise.resolve();
export function flush(force = false) {
  if (!enabled) return Promise.resolve();
  chain = chain
    .then(() => drain(force))
    .catch(() => {
      message = `Chưa kết nối được Auto Sync hoặc chưa lưu được. Kiểm tra terminal chạy ${startCommand} và thử lại.`;
      notify();
    });
  return chain;
}
function enqueue(key: string, base: Data, data: Data) {
  const changes: Data = {};
  for (const name of new Set([...Object.keys(base), ...Object.keys(data)])) {
    if (data[name] !== base[name])
      changes[name] =
        data[name] ?? (name === "step" || name === "page" ? "0" : "");
  }
  if (!Object.keys(changes).length) return Promise.resolve();
  generation++;
  const closing = unsent.get(key) ?? { Key: key, Base: {}, Changes: {} };
  extend(closing, base, changes);
  unsent.set(key, closing);
  pending = true;
  notify();
  const id = prefix + tab + ":" + key;
  const write = store("readwrite", async (db) => {
    const done = promisifyRequest(db.transaction);
    const edit: Edit = (await promisifyRequest(db.get(id))) ?? {
      Key: key,
      Base: {},
      Changes: {},
    };
    extend(edit, base, changes);
    db.put(data, key);
    db.put(edit, id);
    await done;
  });
  writes = Promise.all([writes, write])
    .then(() => {})
    .catch(() => {
      failedWrite = true;
      message = "Lỗi IndexedDB. Hãy xuất JSON trước khi rời bài.";
      notify();
    });
  clearTimeout(timer);
  timer = window.setTimeout(() => flush(), 30000);
  return write;
}
const locallyStudied = new Set<string>();
function rememberStudied(key: string, data: Data) {
  if (lessonMarked(data)) locallyStudied.add(key);
  else locallyStudied.delete(key);
}

function lessonMarked(data: Data) {
  return (
    !!data.studied ||
    Object.keys(data).some(
      (name) => /^seen[0-3]$/.test(name) && data[name] === "1",
    )
  );
}

export function isStudied(key: string) {
  const edit = unsent.get(key);
  if (edit && "studied" in edit.Changes) return lessonMarked(edit.Changes);
  const remote = current.Data?.[key];
  return remote ? lessonMarked(remote) : locallyStudied.has(key);
}

export async function boot() {
  try {
    for (const [key, data] of await entries<string, Data>())
      if (
        typeof key === "string" &&
        key.startsWith("golearn:") &&
        data?.studied
      )
        locallyStudied.add(key);
  } catch {
    /* The server snapshot can still supply progress. */
  }
  if (!enabled) return;
  await flush();
  window.addEventListener("pagehide", () => {
    if (!unsent.size) return;
    // Best effort when a tab closes before the debounce. The durable outbox
    // remains until confirmed on the next visit, even for large drafts.
    const body = JSON.stringify({ Edits: [...unsent.values()] });
    if (new Blob([body]).size < 60000)
      void fetch("/api/leave", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json", "X-GoLearn": "6.1" },
        body,
      }).catch(() => {});
  });
  window.addEventListener("online", () => flush(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) void flush(true);
  });
  window.setInterval(() => {
    if (message) void flush();
    else if (!pending) void poll();
  }, 6000);
}
async function poll() {
  try {
    const view = await api("state");
    if (!pending && JSON.stringify(view) !== JSON.stringify(current)) {
      current = view;
      notify();
    }
  } catch {
    message = `Chưa kết nối được Auto Sync. Chạy lại ${startCommand}.`;
    notify();
  }
}

export async function readLesson(key: string): Promise<Data> {
  if (!enabled) return (await get<Data>(key)) ?? {};
  const data = (!message && current.Data?.[key]) ?? undefined;
  const initial = data || (await get<Data>(key)) || {};
  saved.set(key, initial);
  if (data) await set(key, initial);
  const route = location.hash.slice(1);
  if (route && route !== lastRoute()) {
    const prior = current.Data?.[profile] ?? {};
    await enqueue(profile, prior, { ...prior, route });
  }
  return initial;
}
export function saveLesson(key: string, data: Data) {
  if (!enabled)
    return set(key, data).then(() => {
      if (locallyStudied.has(key) !== lessonMarked(data)) {
        rememberStudied(key, data);
        notify();
      }
    });
  const prior = saved.get(key) ?? {};
  saved.set(key, data);
  return enqueue(key, prior, data);
}
export function changedElsewhere(key: string) {
  if (pending || message || !saved.has(key)) return false;
  const data = current.Data?.[key];
  return (
    data &&
    Object.entries(data).some(
      ([name, value]) => value !== saved.get(key)?.[name],
    )
  );
}
export async function choose(Conflict: Conflict, Choice: string) {
  await flush();
  if (message || pending) return;
  await api("resolve", { Conflict, Choice });
  location.reload();
}
export async function manual() {
  await flush(true);
  for (let i = 0; i < 75 && !message; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    await poll();
    if (!current.Busy) break;
  }
}

// Only the old file can read its IndexedDB. Send to the exact loopback
// origin, and accept imports only in an explicitly opened import window.
export function migrate() {
  const target = window.open(origin + "/#import", "_blank");
  if (!target) {
    alert("Hãy cho phép mở cửa sổ chuyển dữ liệu.");
    return;
  }
  async function send(e: MessageEvent) {
    if (
      e.origin !== origin ||
      e.source !== target ||
      e.data !== "ready-golearn"
    )
      return;
    window.removeEventListener("message", send);
    try {
      const lessons = (await entries<string, Data>()).filter(
        ([k, v]) => /^golearn:v[56]:/.test(k) && v && Object.keys(v).length,
      );
      target?.postMessage({ lessons }, origin);
    } catch {
      alert(
        "Không đọc được bản nháp cũ. Giữ nguyên trình duyệt và kiểm tra IndexedDB.",
      );
    }
  }
  window.addEventListener("message", send);
}
export function receive() {
  if (!enabled || location.hash !== "#import" || !window.opener) return;
  async function accept(e: MessageEvent) {
    if (
      (e.origin !== "null" && e.origin !== "file://") ||
      e.source !== window.opener ||
      !Array.isArray(e.data?.lessons)
    )
      return;
    window.removeEventListener("message", accept);
    const lessons: [string, Data][] = e.data.lessons;
    if (!lessons.length) {
      alert("Không tìm thấy bản nháp trong file cũ.");
      return;
    }
    if (
      !confirm(
        `Chuyển ${lessons.length} bài từ file GoLearn vừa mở sang kho private? Bản cũ vẫn được giữ.`,
      )
    )
      return;
    try {
      await api("edit", {
        Edits: lessons.map(([Key, Changes]) => ({ Key, Base: {}, Changes })),
      });
      await api("sync");
      location.replace("#course");
    } catch {
      alert("Chưa chuyển được. Bản gốc vẫn còn, hãy kiểm tra server.");
    }
  }
  window.addEventListener("message", accept);
  window.opener.postMessage("ready-golearn", "*");
}
