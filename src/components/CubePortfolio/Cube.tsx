import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { profile } from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

const GLOWS = [
  "linear-gradient(140deg, #fb7185 0%, #e11d48 46%, #f59e0b 100%)",
  "linear-gradient(145deg, #fbbf24 0%, #fb7185 58%, #fda4af 100%)",
  "linear-gradient(150deg, #e879f9 0%, #fb7185 48%, #f59e0b 100%)",
  "linear-gradient(135deg, #fdba74 0%, #f43f5e 42%, #fde68a 100%)",
];

const SHIFTS = [
  { x: 16, y: 18 },
  { x: -14, y: 16 },
  { x: -16, y: -10 },
  { x: 14, y: -12 },
];

function activeFaceIndex(angle: number) {
  return ((Math.round(-angle / 90) % 4) + 4) % 4;
}

function PortraitFace() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0c0c0c]">
        <span className="text-6xl font-semibold tracking-[-0.06em] text-white">
          {profile.monogram}
        </span>
        <span className="mt-3 text-[10px] uppercase tracking-[0.35em] text-white/45">
          Portrait
        </span>
      </div>
    );
  }

  return (
    <img
      src={profile.avatar}
      alt={profile.name}
      draggable={false}
      className="h-full w-full object-cover object-[center_18%]"
      onError={() => setFailed(true)}
    />
  );
}

function BadgeFace({
  kicker,
  title,
  tone,
}: {
  kicker: string;
  title: string;
  tone: string;
}) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center bg-[#070707]"
      style={{
        backgroundImage: `radial-gradient(120% 80% at 50% 100%, ${tone}, transparent 62%)`,
      }}
    >
      <span className="text-[10px] uppercase tracking-[0.42em] text-white/45">
        {kicker}
      </span>
      <span className="mt-4 text-center text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
        {title}
      </span>
    </div>
  );
}

const faceShell: CSSProperties = {
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  borderRadius: "1.35rem",
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

export default function CubeShowcase() {
  const [rotation, setRotation] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(true);
  const rotationRef = useRef(0);
  const dragRef = useRef(0);
  const draggingRef = useRef(false);
  const originRef = useRef(0);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || dragging) return;
    const id = window.setInterval(() => {
      setRotation((value) => value - 90);
    }, 3200);
    return () => window.clearInterval(id);
  }, [playing, dragging]);

  const shown = dragging ? rotation + drag : rotation;
  const face = activeFaceIndex(shown);
  const shift = SHIFTS[face];

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    originRef.current = event.clientX;
    dragRef.current = 0;
    setDrag(0);
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const next = (event.clientX - originRef.current) * 0.55;
    dragRef.current = next;
    setDrag(next);
  };

  const finishDrag = () => {
    if (!draggingRef.current) return;
    const snapped = Math.round((rotationRef.current + dragRef.current) / 90) * 90;
    draggingRef.current = false;
    dragRef.current = 0;
    rotationRef.current = snapped;
    setRotation(snapped);
    setDrag(0);
    setDragging(false);
  };

  return (
    <div className="flex w-full flex-col items-center">
      <div className="cube-stage relative">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute rounded-[1.85rem] opacity-80 blur-[18px]"
          animate={{ x: shift.x * 0.35, y: shift.y * 0.45 }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{
            width: "calc(var(--cube-size) * 1.08)",
            height: "calc(var(--cube-size) * 1.08)",
            left: "50%",
            top: "50%",
            marginLeft: "calc(var(--cube-size) * -0.54)",
            marginTop: "calc(var(--cube-size) * -0.54)",
            background: GLOWS[face],
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute rounded-[1.7rem]"
          animate={{ x: shift.x, y: shift.y }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{
            width: "calc(var(--cube-size) + 10px)",
            height: "calc(var(--cube-size) + 10px)",
            left: "50%",
            top: "50%",
            marginLeft: "calc((var(--cube-size) + 10px) / -2)",
            marginTop: "calc((var(--cube-size) + 10px) / -2)",
            background: GLOWS[face],
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute rounded-[1.55rem] opacity-70"
          animate={{ x: shift.x * 0.45, y: shift.y * 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{
            width: "var(--cube-size)",
            height: "var(--cube-size)",
            left: "50%",
            top: "50%",
            marginLeft: "calc(var(--cube-size) / -2)",
            marginTop: "calc(var(--cube-size) / -2)",
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.55), rgba(255,255,255,0.05) 42%, transparent 70%)",
          }}
        />

        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: "var(--cube-size)",
            height: "var(--cube-size)",
            marginLeft: "calc(var(--cube-size) / -2)",
            marginTop: "calc(var(--cube-size) / -2)",
            perspective: "1200px",
          }}
        >
          <motion.div
            className="relative h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
            animate={{ rotateY: rotation + drag }}
            transition={
              dragging ? { duration: 0 } : { duration: 1.05, ease: EASE }
            }
            style={{ transformStyle: "preserve-3d" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            <div style={{ ...faceShell, transform: "rotateY(0deg) translateZ(calc(var(--cube-size) / 2))" }}>
              <PortraitFace />
            </div>
            <div style={{ ...faceShell, transform: "rotateY(90deg) translateZ(calc(var(--cube-size) / 2))" }}>
              <BadgeFace kicker="Monogram" title={profile.monogram} tone="rgba(251,191,36,0.28)" />
            </div>
            <div style={{ ...faceShell, transform: "rotateY(180deg) translateZ(calc(var(--cube-size) / 2))" }}>
              <BadgeFace kicker="Role" title="MERN" tone="rgba(244,63,94,0.32)" />
            </div>
            <div style={{ ...faceShell, transform: "rotateY(-90deg) translateZ(calc(var(--cube-size) / 2))" }}>
              <BadgeFace kicker="Focus" title="QA" tone="rgba(192,132,252,0.28)" />
            </div>
            <div
              aria-hidden
              style={{
                ...faceShell,
                borderRadius: 0,
                background:
                  "linear-gradient(180deg, #2a2a2a 0%, #0a0a0a 40%, #050505 100%)",
                transform: "rotateX(90deg) translateZ(calc(var(--cube-size) / 2))",
              }}
            />
            <div
              aria-hidden
              style={{
                ...faceShell,
                borderRadius: 0,
                background: "linear-gradient(180deg, #050505, #1a1a1a)",
                transform: "rotateX(-90deg) translateZ(calc(var(--cube-size) / 2))",
              }}
            />
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-pressed={playing}
        aria-label={playing ? "Pause cube rotation" : "Play cube rotation"}
        className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/70 transition hover:border-white/30 hover:text-white"
      >
        {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
