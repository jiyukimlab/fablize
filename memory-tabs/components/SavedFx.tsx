"use client";

import { motion, AnimatePresence } from "framer-motion";

/** Brief "BOOKMARK SAVED — 찰칵" flash shown right after a tab is stored. */
export function SavedFx({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[55] flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="pixel-border bg-[color:var(--paper)] px-7 py-5 text-center"
            initial={{ scale: 0.6, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <motion.div
              className="text-[34px] mb-1"
              initial={{ rotate: -18 }}
              animate={{ rotate: [-18, 8, 0] }}
              transition={{ duration: 0.4 }}
            >
              📖
            </motion.div>
            <div className="font-arcade text-[11px] tracking-wide mb-1">
              BOOKMARK SAVED
            </div>
            <div className="text-[13px] text-[color:var(--ink-soft)]">찰칵</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
