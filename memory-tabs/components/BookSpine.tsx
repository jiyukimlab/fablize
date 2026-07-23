"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import type { Entry } from "@/lib/types";
import { EMOTION_MAP } from "@/lib/types";
import { formatDate } from "@/lib/date";

// Deterministic width per entry so the shelf looks like real, varied book spines
// without needing Math.random (which would jitter on every render).
function spineWidth(entry: Entry): number {
  const base = 30;
  const span = 20;
  let h = 0;
  for (let i = 0; i < entry.id.length; i++) h = (h * 31 + entry.id.charCodeAt(i)) >>> 0;
  return base + (h % span);
}

export const BookSpine = forwardRef<
  HTMLButtonElement,
  {
    entry: Entry;
    index: number;
    justAdded: boolean;
    onClick: (entry: Entry) => void;
  }
>(function BookSpine({ entry, index, justAdded, onClick }, ref) {
  const [hover, setHover] = useState(false);
  const emotion = EMOTION_MAP[entry.emotion];
  const width = spineWidth(entry);

  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      initial={
        justAdded
          ? { y: -140, opacity: 0, rotate: -6 }
          : { y: 20, opacity: 0 }
      }
      animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={
        justAdded
          ? { type: "spring", stiffness: 260, damping: 18, delay: 0.05 }
          : { duration: 0.25, delay: Math.min(index * 0.03, 0.4) }
      }
      whileHover={{ y: -14 }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={() => onClick(entry)}
      className="spine"
      style={{
        width,
        background: emotion.color,
        color: emotion.ink,
      }}
      aria-label={`${emotion.label} · ${formatDate(entry.createdAt)} · ${entry.text}`}
    >
      <span
        className="spine__tab"
        style={{ background: emotion.ink, borderColor: emotion.edge }}
      />
      <span className="spine__label">{entry.text}</span>

      {hover && (
        <span className="tab-tooltip" style={{ color: "var(--ink)" }}>
          <span className="block text-[11px] mb-1" style={{ color: emotion.edge }}>
            {emotion.dot} {emotion.label} · {formatDate(entry.createdAt)}
          </span>
          <span className="block text-[12px] leading-[1.6]">
            &ldquo;
            {entry.text.length > 42 ? `${entry.text.slice(0, 42)}…` : entry.text}
            &rdquo;
          </span>
        </span>
      )}
    </motion.button>
  );
});
