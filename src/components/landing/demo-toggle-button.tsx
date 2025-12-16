"use client";

import { motion } from "framer-motion";

interface DemoToggleButtonProps {
  onViewDemo?: () => void;
}

export function DemoToggleButton({ onViewDemo }: DemoToggleButtonProps) {
  if (!onViewDemo) return null;

  return (
    <motion.button
      onClick={onViewDemo}
      className="fixed top-6 right-6 z-50 px-4 py-2 bg-[#1E293B]/80 backdrop-blur-sm text-[#4DD0E1] rounded-full border border-[#4DD0E1]/30 hover:bg-[#1E293B] transition-all"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="View app demo"
    >
      View App Demo →
    </motion.button>
  );
}

