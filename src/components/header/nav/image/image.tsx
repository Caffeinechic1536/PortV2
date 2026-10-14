import React from "react";
import { motion } from "motion/react";
import styles from "./style.module.scss";
import { opacity } from "../../anim";

const NOTES: Record<string, string> = {
  Home: "Computer engineering, with the work centered on machine learning.",
  Experience: "Coursework, labs, and research, in the order they happened.",
  Skills: "Python, PyTorch, vision, and the tools around a real pipeline.",
  Projects: "Search, detection, edge inference, data, and experiment tracking.",
  Notes: "Short writing on the work, kept to what is actually finished.",
  Contact: "A note is enough. The form goes straight to Khushi.",
};

const Index: React.FC<{ title: string; isActive: boolean }> = ({
  title,
  isActive,
}) => {
  return (
    <motion.div
      variants={opacity}
      initial="initial"
      animate={isActive ? "open" : "closed"}
      className={styles.imageContainer}
      style={{ width: 320, height: 220, marginTop: 72, flex: "0 0 auto" }}
    >
      <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#14201f] px-6 py-5 text-[#f6f3ee]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/55">
          Khushi Surti
        </p>
        <p className="mt-5 font-display text-[1.65rem] font-semibold leading-none tracking-tight">
          {title}
        </p>
        <p className="mt-2 text-[13px] leading-snug text-white/70">
          {NOTES[title]}
        </p>
      </div>
    </motion.div>
  );
};

export default Index;
