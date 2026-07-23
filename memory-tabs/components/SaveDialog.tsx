"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { EmotionKey } from "@/lib/types";
import { EMOTIONS } from "@/lib/types";

const SOURCE_PRESETS = ["책", "유튜브", "영화", "노래", "대화", "직접 입력"];

export function SaveDialog({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: { text: string; source: string; emotion: EmotionKey }) => void;
}) {
  const [text, setText] = useState("");
  const [sourcePreset, setSourcePreset] = useState(SOURCE_PRESETS[0]);
  const [sourceCustom, setSourceCustom] = useState("");
  const [emotion, setEmotion] = useState<EmotionKey>("comfort");
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      setText("");
      setSourcePreset(SOURCE_PRESETS[0]);
      setSourceCustom("");
      setEmotion("comfort");
      // focus after the open animation settles
      const t = setTimeout(() => textRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const custom = sourcePreset === "직접 입력";
  const canSave = text.trim().length > 0;

  function submit() {
    if (!canSave) return;
    const source = (custom ? sourceCustom.trim() : sourcePreset) || "기타";
    onSave({ text: text.trim(), source, emotion });
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ background: "rgba(43,36,22,0.45)" }}
          onClick={onClose}
        >
          <motion.div
            className="pixel-border w-full max-w-[440px] bg-[color:var(--paper)] p-5 max-h-[92vh] overflow-y-auto thin-scroll"
            initial={{ y: 30, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="오늘의 문장 저장"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-pixel-bold text-[16px]">📖 오늘의 문장</h2>
              <button
                type="button"
                onClick={onClose}
                className="font-pixel-bold text-[14px] px-2"
                aria-label="닫기"
              >
                ✕
              </button>
            </div>
            <hr className="dotline mb-4" />

            <label className="block text-[13px] mb-2">
              오늘 마음에 남은 문장은?
            </label>
            <textarea
              ref={textRef}
              className="pixel-textarea text-[14px] mb-4"
              rows={3}
              maxLength={200}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="한 줄이면 충분해요."
            />

            <label className="block text-[13px] mb-2">출처</label>
            <div className="flex gap-2 mb-3">
              <select
                className="pixel-select text-[14px]"
                style={{ width: custom ? "40%" : "100%" }}
                value={sourcePreset}
                onChange={(e) => setSourcePreset(e.target.value)}
              >
                {SOURCE_PRESETS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {custom && (
                <input
                  className="pixel-input text-[14px]"
                  style={{ width: "60%" }}
                  value={sourceCustom}
                  onChange={(e) => setSourceCustom(e.target.value)}
                  placeholder="제목 / 채널명"
                />
              )}
            </div>

            <label className="block text-[13px] mb-2">감정</label>
            <div className="grid grid-cols-3 gap-2 mb-5">
              {EMOTIONS.map((em) => {
                const active = emotion === em.key;
                return (
                  <button
                    key={em.key}
                    type="button"
                    onClick={() => setEmotion(em.key)}
                    className="text-[13px] py-2 border-[3px] border-ink flex items-center justify-center gap-1"
                    style={{
                      background: active ? em.color : "transparent",
                      color: active ? em.ink : "var(--ink)",
                      boxShadow: active
                        ? "inset 0 0 0 2px rgba(43,36,22,0.35)"
                        : "none",
                    }}
                  >
                    <span
                      className="inline-block w-2.5 h-2.5 border-2 border-ink"
                      style={{ background: em.color }}
                    />
                    {em.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={submit}
              disabled={!canSave}
              className="pixel-btn w-full text-[15px]"
              style={{ opacity: canSave ? 1 : 0.4, cursor: canSave ? "pointer" : "not-allowed" }}
            >
              책갈피 꽂기 ▌
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
