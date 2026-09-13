import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })

  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80])

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center"
    >
      {/* the three.js drone field shows through here almost undimmed,
          only a soft vignette to keep the type legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 62%, rgba(10,13,17,0.5) 0%, rgba(10,13,17,0.14) 45%, transparent 75%)",
        }}
      />

      {/* HUD corner brackets, kept as the one instrument-panel motif */}
      <div className="absolute inset-6 md:inset-10 pointer-events-none z-20">
        {["top-0 left-0", "top-0 right-0 rotate-90", "bottom-0 left-0 -rotate-90", "bottom-0 right-0 rotate-180"].map(
          (pos, i) => (
            <div key={i} className={`absolute ${pos} w-10 h-10`}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                <path d="M2 20 L2 2 L20 2" stroke="#ccd0cf" strokeWidth="1.5" fill="none" opacity="0.6" />
              </svg>
            </div>
          )
        )}
        <div className="absolute top-4 left-4 md:left-8 hud-text text-[10px] tracking-[0.3em] blink" style={{ color: "#ff7a59" }}>
          ● LIVE FEED
        </div>
        <div className="absolute top-4 right-4 md:right-8 hud-text text-[10px] text-mist tracking-widest hidden md:block">
          20.2961°N / 85.8245°E
        </div>
      </div>

      {/* content */}
      <motion.div
        style={{ opacity: fade, y: titleY }}
        className="relative z-30 flex flex-col items-center text-center px-6 pt-24"
      >
        <span className="hud-text text-[11px] md:text-xs tracking-[0.4em] text-sky mb-6">
          UNMANNED AERIAL SYSTEMS · ESTABLISHED IN INDIA
        </span>

        <h1 className="font-display text-[13vw] md:text-[6.4vw] leading-[1.02] text-signal tracking-tight">
          See beyond
          <br />
          <span className="gradient-text italic">the horizon</span>
        </h1>

        <p className="mt-8 max-w-xl text-mist text-base md:text-lg font-light">
          Sky Eye Technology designs, builds and flies drones for a living. Every airframe
          is engineered in-house, every mission is flown by a certified pilot, and every
          new pilot is trained by the people who fly for a living.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <motion.a
            href="#services"
            data-cursor-hover
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{ color: "#06141b" }}
            className="glow-pulse hud-text text-xs tracking-[0.2em] bg-signal px-7 py-3.5 font-bold hover:bg-white transition-colors"
          >
            Explore Fleet
          </motion.a>
          <motion.a
            href="#academy"
            data-cursor-hover
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="hud-text text-xs tracking-[0.2em] border border-mist/40 text-signal px-7 py-3.5 hover:border-signal hover:text-signal transition-colors"
          >
            Join Academy
          </motion.a>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <span className="hud-text text-[10px] text-mist tracking-[0.3em]">Descend</span>
        <div className="w-[1px] h-8" style={{ background: "linear-gradient(to bottom, #45e0c4, #b18cff, transparent)" }} />
      </motion.div>
    </section>
  )
}
