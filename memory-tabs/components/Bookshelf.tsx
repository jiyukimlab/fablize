"use client";

import { AnimatePresence } from "framer-motion";
import type { Entry, Emotion } from "@/lib/types";
import { EMOTIONS } from "@/lib/types";
import { BookSpine } from "./BookSpine";

function Shelf({
  emotion,
  entries,
  justAddedId,
  onOpen,
}: {
  emotion: Emotion;
  entries: Entry[];
  justAddedId: string | null;
  onOpen: (entry: Entry) => void;
}) {
  return (
    <section className="mb-9">
      <div className="flex items-end justify-between mb-2 px-1">
        <h3 className="font-pixel-bold text-[15px] flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 border-2 border-ink"
            style={{ background: emotion.color }}
          />
          {emotion.label}
        </h3>
        <span className="text-[12px] text-[color:var(--ink-soft)]">
          {entries.length} tabs
        </span>
      </div>

      <div className="shelf-books">
        <AnimatePresence mode="popLayout">
          {entries.length === 0 ? (
            <div
              className="spine spine--empty"
              style={{ width: 46 }}
              aria-hidden
            />
          ) : (
            entries.map((entry, i) => (
              <BookSpine
                key={entry.id}
                entry={entry}
                index={i}
                justAdded={justAddedId === entry.id}
                onClick={onOpen}
              />
            ))
          )}
        </AnimatePresence>
      </div>
      <div className="shelf-plank" />
    </section>
  );
}

export function Bookshelf({
  entries,
  justAddedId,
  hideEmpty = false,
  onOpen,
}: {
  entries: Entry[];
  justAddedId: string | null;
  hideEmpty?: boolean;
  onOpen: (entry: Entry) => void;
}) {
  return (
    <div>
      {EMOTIONS.map((emotion) => {
        const shelfEntries = entries
          .filter((e) => e.emotion === emotion.key)
          .sort((a, b) => b.createdAt - a.createdAt);
        if (hideEmpty && shelfEntries.length === 0) return null;
        return (
          <Shelf
            key={emotion.key}
            emotion={emotion}
            entries={shelfEntries}
            justAddedId={justAddedId}
            onOpen={onOpen}
          />
        );
      })}
    </div>
  );
}
