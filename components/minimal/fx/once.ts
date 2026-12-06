/**
 * "Play once per session" for intro animations (Num with `onceKey`, Pipeline).
 *
 * The set of keys is read once per page load, so every instance sharing a key
 * in the same load still animates together; on later loads in the same
 * browser session they render settled. Storage failures just mean "not played".
 */
const STORAGE_KEY = "exa:played";

let loaded: Set<string> | null = null;

function playedAtLoad(): Set<string> {
  if (loaded) return loaded;
  loaded = new Set();
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) for (const k of JSON.parse(raw) as string[]) loaded.add(k);
  } catch {
    /* storage blocked or malformed: treat as fresh */
  }
  return loaded;
}

/** True if `key` already played earlier in this browser session (client only). */
export function playedBefore(key: string): boolean {
  if (typeof window === "undefined") return false;
  return playedAtLoad().has(key);
}

/** Records `key` for later page loads in this session. */
export function markPlayed(key: string): void {
  playedAtLoad(); // snapshot first, so other instances in this load still play
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const keys = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    if (keys.has(key)) return;
    keys.add(key);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...keys]));
  } catch {
    /* ignore */
  }
}

/** For useSyncExternalStore when the value never changes after load. */
export const noopSubscribe = () => () => {};
