import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { techCategories } from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

function SkillCard({
  title,
  accent,
  skills,
  index,
}: {
  title: string;
  accent: string;
  skills: readonly string[];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 18 });

  const onMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 8);
  };

  return (
    <div className="[perspective:900px]">
      <motion.article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
        className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full blur-3xl"
          style={{ background: accent, opacity: 0.22 }}
        />
        <div className="mb-5 flex items-center gap-3" style={{ transform: "translateZ(24px)" }}>
          <span className="h-8 w-px" style={{ background: accent }} />
          <h3 className="text-sm font-medium tracking-wide text-white">{title}</h3>
        </div>
        <ul className="flex flex-wrap gap-2" style={{ transform: "translateZ(16px)" }}>
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-xs text-white/75"
            >
              {skill}
            </li>
          ))}
        </ul>
      </motion.article>
    </div>
  );
}

export default function TechStackSection() {
  return (
    <section className="relative px-5 pb-24 pt-8 sm:px-8 sm:pb-32">
      <div className="pointer-events-none absolute right-[8%] top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,193,108,0.1),transparent_70%)]" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-10 max-w-xl"
        >
          <p className="text-[11px] uppercase tracking-[0.42em] text-white/40">Capabilities</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Technical stack
          </h2>
          <div className="mt-6 h-px w-full max-w-xs bg-white/15" />
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {techCategories.map((category, index) => (
            <SkillCard
              key={category.title}
              title={category.title}
              accent={category.accent}
              skills={category.skills}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
