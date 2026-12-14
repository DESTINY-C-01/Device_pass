"use client";

import { motion } from "framer-motion";
import { useApp } from "@/lib/store";

export function PendingBanner() {
  const { me } = useApp();
  if (!me || me.role !== "technician" || me.verified) return null;
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-5 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm">
      <b>Awaiting verification.</b> An admin must verify your account before you can update repairs or log maintenance.
    </motion.div>
  );
}
