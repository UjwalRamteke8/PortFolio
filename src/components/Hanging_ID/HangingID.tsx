import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

function Avatar() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111]">
        <span className="text-3xl font-semibold tracking-tight text-white">{profile.monogram}</span>
      </div>
    );
  }

  return (
    <img
      src={profile.avatar}
      alt={profile.name}
      className="h-full w-full object-cover object-[center_18%]"
      onError={() => setFailed(true)}
    />
  );
}

export default function HangingID() {
  const [held, setHeld] = useState(false);

  return (
    <section className="relative px-5 py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.14),transparent_68%)]" />

      <motion.div
        className="relative mx-auto flex max-w-lg flex-col items-center"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <p className="mb-8 text-[11px] uppercase tracking-[0.42em] text-white/40">Identity</p>

        <div className="relative h-3 w-24 rounded-full bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-900 shadow-[0_10px_24px_rgba(0,0,0,0.65)]" />
        <div className="h-2 w-px bg-white/50" />

        <motion.div
          drag="x"
          dragConstraints={{ left: -72, right: 72 }}
          dragElastic={0.28}
          dragTransition={{ bounceStiffness: 140, bounceDamping: 11 }}
          onDragStart={() => setHeld(true)}
          onDragEnd={() => setHeld(false)}
          animate={held ? { rotate: 0 } : { rotate: [-7, 7, -7] }}
          transition={
            held
              ? { type: "spring", stiffness: 80, damping: 14 }
              : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "top center" }}
          className="flex cursor-grab flex-col items-center active:cursor-grabbing"
        >
          <div className="h-[4.5rem] w-px bg-gradient-to-b from-zinc-200/90 via-zinc-400/50 to-zinc-700/10" />
          <div className="mb-3 h-3.5 w-10 rounded-full border border-white/25 bg-gradient-to-b from-zinc-500 to-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]" />

          <article className="w-[min(78vw,20.5rem)] rounded-[1.6rem] bg-gradient-to-br from-rose-400 via-white/50 to-amber-300 p-px shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <div className="rounded-[1.55rem] bg-[#050505]/95 p-5 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/40">
                <span>Access</span>
                <span>UR-CE</span>
              </div>

              <div className="relative mx-auto w-[9.5rem]">
                <div className="absolute -inset-1.5 rounded-[1.15rem] bg-gradient-to-br from-rose-500 via-fuchsia-400 to-amber-300 opacity-90" />
                <div className="relative aspect-square overflow-hidden rounded-[1rem] bg-[#111]">
                  <Avatar />
                </div>
              </div>

              <h2 className="mt-5 text-center text-2xl font-semibold tracking-[-0.04em] text-white">
                {profile.name}
              </h2>
              <p className="mt-1 text-center text-[11px] uppercase tracking-[0.28em] text-white/50">
                {profile.role}
              </p>

              <div className="mx-auto mt-4 h-px w-24 bg-white/15" />

              <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-white/70">
                <MapPin className="h-3.5 w-3.5 text-rose-300/80" />
                {profile.location}
              </p>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">Clearance</p>
                  <p className="text-xs text-white/75">MERN · QA</p>
                </div>
                <div className="h-8 w-11 rounded-md bg-gradient-to-br from-amber-200/90 via-amber-500/40 to-zinc-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]" />
              </div>
            </div>
          </article>
        </motion.div>

        <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-white/30">Drag the badge</p>
      </motion.div>
    </section>
  );
}
