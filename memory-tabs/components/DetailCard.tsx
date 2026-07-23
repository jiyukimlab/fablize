"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Entry } from "@/lib/types";
import { EMOTION_MAP } from "@/lib/types";
import { formatFullDate } from "@/lib/date";

export function DetailCard({
  entry,
  onClose,
  onDelete,
}: {
  entry: Entry | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}) {
  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entry, onClose]);

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ background: "rgba(43,36,22,0.45)" }}
          onClick={onClose}
        >
          <motion.div
            className="pixel-border w-full max-w-[420px] p-6 bg-[color:var(--paper)]"
            style={{ transformOrigin: "top center", transformPerspective: 900 }}
            initial={{ rotateX: -88, opacity: 0, y: -10 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={{ rotateX: -70, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[26px]">📖</span>
              <button
                type="button"
                onClick={onClose}
                className="font-pixel-bold text-[14px] px-2"
                aria-label="닫기"
              >
                ✕
              </button>
            </div>

            <div className="text-[12px] text-[color:var(--ink-soft)] mb-1">
              {formatFullDate(entry.createdAt)}
            </div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="inline-flex items-center gap-1 text-[12px] px-2 py-1 border-2 border-ink"
                style={{
                  background: EMOTION_MAP[entry.emotion].color,
                  color: EMOTION_MAP[entry.emotion].ink,
                }}
              >
                {EMOTION_MAP[entry.emotion].dot} {EMOTION_MAP[entry.emotion].label}
              </span>
            </div>

            <hr className="dotline mb-4" />

            <p className="text-[17px] leading-[1.9] mb-5 whitespace-pre-wrap">
              &ldquo;{entry.text}&rdquo;
            </p>

            <div className="text-[13px] text-[color:var(--ink-soft)] mb-6">
              출처 · <span className="text-ink">{entry.source}</span>
            </div>

            <hr className="dotline mb-4" />

            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={() => onDelete(entry.id)}
                className="pixel-btn pixel-btn--ghost text-[13px]"
              >
                🗑 빼내기
              </button>
              <button
                type="button"
                onClick={onClose}
                className="pixel-btn text-[13px]"
              >
                책장에 두기
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
