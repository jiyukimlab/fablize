"use client";

import { useEffect, useMemo, useState } from "react";
import type { EmotionKey, Entry } from "@/lib/types";
import { EMOTIONS } from "@/lib/types";
import { loadEntries, saveEntries, seedEntries, newId } from "@/lib/store";
import { formatFullDate } from "@/lib/date";
import { Bookshelf } from "@/components/Bookshelf";
import { SaveDialog } from "@/components/SaveDialog";
import { DetailCard } from "@/components/DetailCard";
import { SavedFx } from "@/components/SavedFx";

export default function Page() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [saveOpen, setSaveOpen] = useState(false);
  const [detail, setDetail] = useState<Entry | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [savedFx, setSavedFx] = useState(false);

  // hydrate from localStorage (seed on first visit)
  useEffect(() => {
    const existing = loadEntries();
    if (existing.length === 0) {
      const seeded = seedEntries();
      setEntries(seeded);
      saveEntries(seeded);
    } else {
      setEntries(existing);
    }
    setReady(true);
  }, []);

  // persist on change
  useEffect(() => {
    if (ready) saveEntries(entries);
  }, [entries, ready]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((e) => {
      const em = EMOTIONS.find((x) => x.key === e.emotion);
      return (
        e.text.toLowerCase().includes(q) ||
        e.source.toLowerCase().includes(q) ||
        (em ? em.label.toLowerCase().includes(q) : false)
      );
    });
  }, [entries, query]);

  const searching = query.trim().length > 0;

  function handleSave(data: { text: string; source: string; emotion: EmotionKey }) {
    const entry: Entry = {
      id: newId(),
      text: data.text,
      source: data.source,
      emotion: data.emotion,
      createdAt: Date.now(),
    };
    setEntries((prev) => [...prev, entry]);
    setSaveOpen(false);
    setJustAddedId(entry.id);
    setSavedFx(true);
    setQuery("");
    window.setTimeout(() => setSavedFx(false), 1100);
    window.setTimeout(() => setJustAddedId(null), 1600);
  }

  function handleDelete(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    setDetail(null);
  }

  return (
    <main className="min-h-screen max-w-[560px] mx-auto px-5 pb-28 pt-9">
      {/* header */}
      <header className="text-center mb-7">
        <div className="text-[11px] tracking-[3px] text-[color:var(--ink-soft)] mb-2">
          A LITTLE PIXEL LIBRARY
        </div>
        <h1 className="font-arcade text-[19px] leading-[1.5] mb-2">
          MEMORY
          <br />
          TABS
        </h1>
        <div className="inline-block text-[12px] px-3 py-1 border-2 border-ink bg-[color:var(--paper)]">
          {ready ? formatFullDate(Date.now()) : " "}
        </div>
      </header>

      {/* toolbar */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] pointer-events-none">
            🔍
          </span>
          <input
            className="pixel-input text-[14px]"
            style={{ paddingLeft: 34 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="문장 · 출처 · 감정 검색"
            aria-label="검색"
          />
        </div>
        {searching && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="pixel-btn pixel-btn--ghost text-[13px]"
            aria-label="검색 지우기"
          >
            ✕
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => setSaveOpen(true)}
        className="pixel-btn w-full text-[15px] mb-7"
      >
        ＋ 오늘의 문장 저장
      </button>

      <div className="flex items-center gap-3 mb-5">
        <hr className="dotline flex-1" />
        <span className="font-pixel-bold text-[13px] tracking-[2px]">
          📚 {searching ? "검색 결과" : "MY BOOKSHELF"}
        </span>
        <hr className="dotline flex-1" />
      </div>

      {ready && (
        <>
          {searching && filtered.length === 0 ? (
            <p className="text-center text-[13px] text-[color:var(--ink-soft)] py-10">
              &ldquo;{query}&rdquo;에 꽂힌 책갈피가 없어요.
            </p>
          ) : (
            <Bookshelf
              entries={filtered}
              justAddedId={justAddedId}
              hideEmpty={searching}
              onOpen={setDetail}
            />
          )}

          <p className="text-center text-[12px] text-[color:var(--ink-soft)] mt-8">
            모두 {entries.length}장의 책갈피가 꽂혀 있어요.
          </p>
        </>
      )}

      <SaveDialog
        open={saveOpen}
        onClose={() => setSaveOpen(false)}
        onSave={handleSave}
      />
      <DetailCard entry={detail} onClose={() => setDetail(null)} onDelete={handleDelete} />
      <SavedFx show={savedFx} />
    </main>
  );
}
