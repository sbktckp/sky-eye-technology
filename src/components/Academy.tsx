import type { CSSProperties } from "react"
import { motion } from "framer-motion"
import Reveal from "./Reveal"

const COURSES = [
  {
    level: "BASIC",
    title: "RPA Ground School",
    duration: "2 WEEKS",
    offset: "md:mt-0",
    accent: "#45e0c4",
    points: ["Air law & DGCA regulations", "Airframe & propulsion theory", "Basic simulator flight hours"],
  },
  {
    level: "ADVANCED",
    title: "Remote Pilot Certification",
    duration: "4 WEEKS",
    offset: "md:mt-16",
    accent: "#b18cff",
    points: ["DGCA-approved RPC training", "Live cross-country flight ops", "Emergency & failsafe procedures"],
  },
  {
    level: "PRO",
    title: "Commercial Drone Operator",
    duration: "6 WEEKS",
    offset: "md:mt-6",
    accent: "#ff7a59",
    points: ["Mapping, thermal & LiDAR payloads", "Enterprise mission planning", "Placement with partner operators"],
  },
]

export default function Academy() {
  return (
    <section id="academy" className="relative py-28 md:py-36 bg-panel/40 border-t border-line overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(74,92,106,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(74,92,106,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <Reveal>
          <div className="grid md:grid-cols-12 gap-6 mb-20">
            <div className="md:col-span-7">
              <span className="hud-text text-[11px] text-sky tracking-[0.4em]">// 002 TRAINING WING</span>
              <h2 className="text-4xl md:text-6xl font-black text-mist mt-3">
                SKY EYE <span className="gradient-text">ACADEMY</span>
              </h2>
            </div>
            <p className="md:col-span-5 text-mist self-end text-sm md:text-base">
              From a first solo hover to a commercial certification, our training is built by
              working drone operators, not classroom theorists. Three tracks, one runway.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {COURSES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12} className={c.offset}>
              <motion.div
                data-cursor-hover
                data-cursor-label={c.level}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={
                  {
                    "--accent": c.accent,
                    transform: i === 1 ? "rotate(0.4deg)" : i === 2 ? "rotate(-0.4deg)" : undefined,
                  } as CSSProperties
                }
                className="group relative h-full border border-line bg-void/60 p-8 pt-10 overflow-hidden transition-colors"
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = c.accent)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "")}
              >
                <span
                  className="absolute -bottom-6 -right-3 hud-text text-[110px] font-black text-line/60 select-none leading-none pointer-events-none z-0"
                  aria-hidden
                >
                  {i + 1}
                </span>

                <div className="relative z-10 flex items-center justify-between mb-6">
                  <span
                    className="hud-text text-[10px] tracking-[0.3em] px-2 py-1 bg-void border"
                    style={{ color: c.accent, borderColor: `${c.accent}66` }}
                  >
                    {c.level}
                  </span>
                  <span className="hud-text text-[10px] tracking-[0.2em] text-mist">{c.duration}</span>
                </div>
                <h3 className="relative z-10 text-2xl font-bold mb-6 min-h-[64px] md:min-h-[80px]" style={{ color: c.accent }}>
                  {c.title}
                </h3>
                <ul className="relative z-10 space-y-3">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-mist">
                      <span className="mt-1" style={{ color: c.accent }}>▸</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-8 pt-6 border-t border-line">
                  <span
                    className="hud-text text-xs tracking-[0.2em] text-mist accent-on-hover transition-colors"
                  >
                    ENROLL NOW →
                  </span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
