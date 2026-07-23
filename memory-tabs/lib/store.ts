import type { Entry } from "./types";

const KEY = "memory-tabs.entries.v1";

export function loadEntries(): Entry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Entry[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (e) => e && typeof e.text === "string" && typeof e.createdAt === "number",
    );
  } catch {
    return [];
  }
}

export function saveEntries(entries: Entry[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries));
  } catch {
    /* storage full or unavailable — fail quietly, the UI keeps its in-memory copy */
  }
}

export function newId(): string {
  // crypto.randomUUID is available in every browser we target; fall back just in case.
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

/** A couple of sample tabs so the shelf isn't empty on first open. */
export function seedEntries(): Entry[] {
  const day = 86_400_000;
  const base = Date.parse("2026-07-13T09:00:00");
  return [
    {
      id: newId(),
      text: "천천히 가도 멈추지만 않으면 된다.",
      source: "유튜브",
      emotion: "flutter",
      createdAt: base,
    },
    {
      id: newId(),
      text: "괜찮아, 오늘의 나는 오늘의 최선이었다.",
      source: "위로가 필요한 밤",
      emotion: "comfort",
      createdAt: base - day * 3,
    },
    {
      id: newId(),
      text: "한 번에 한 가지. 지금 이 문장에만 집중.",
      source: "딥 워크",
      emotion: "focus",
      createdAt: base - day * 5,
    },
    {
      id: newId(),
      text: "시작이 반이 아니라, 시작이 전부다.",
      source: "아주 작은 습관의 힘",
      emotion: "motivation",
      createdAt: base - day * 8,
    },
    {
      id: newId(),
      text: "그 여름의 냄새는 아직도 문장 사이에 남아 있다.",
      source: "파랑돌",
      emotion: "reminisce",
      createdAt: base - day * 14,
    },
  ];
}
