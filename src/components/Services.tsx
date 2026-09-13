import { useState, type CSSProperties } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Reveal from "./Reveal"

const ACCENTS = {
  signal: { text: "text-signal", border: "border-signal", hex: "#45e0c4" },
  coral: { text: "text-coral", border: "border-coral", hex: "#ff7a59" },
  violet: { text: "text-violet", border: "border-violet", hex: "#b18cff" },
  amber: { text: "text-amber", border: "border-amber", hex: "#ffc65c" },
} as const

const SERVICES = [
  {
    id: "survey",
    title: "Aerial Surveying & Mapping",
    tag: "GIS / SURVEY",
    desc: "Centimeter-accurate orthomosaics, 3D terrain models and volumetric stockpile analysis for construction, mining and agriculture, flown on RTK-corrected grids.",
    stat: "±2cm",
    statLabel: "GROUND ACCURACY",
    Icon: IconSurvey,
    accent: ACCENTS.signal,
  },
  {
    id: "agri",
    title: "Precision Agri-Spraying",
    tag: "AGRITECH",
    desc: "Multispectral crop-health imaging paired with autonomous spraying drones. Variable-rate application cuts chemical use while lifting yield.",
    stat: "8 acres/hr",
    statLabel: "COVERAGE RATE",
    Icon: IconAgri,
    accent: ACCENTS.coral,
  },
  {
    id: "watch",
    title: "Surveillance & Security",
    tag: "DEFENSE / SAFETY",
    desc: "Thermal-imaging patrol drones with live encrypted downlink for perimeter security, crowd monitoring and disaster response teams.",
    stat: "40min",
    statLabel: "PATROL ENDURANCE",
    Icon: IconWatch,
    accent: ACCENTS.violet,
  },
  {
    id: "film",
    title: "Cinematic & Event Capture",
    tag: "MEDIA",
    desc: "FPV cinewhoops for corridor chases, heavy-lift cinema rigs for feature work, all built and flown by the same team that races them.",
    stat: "6K/60",
    statLabel: "CAPTURE",
    Icon: IconFilm,
    accent: ACCENTS.amber,
  },
  {
    id: "inspect",
    title: "Infrastructure Inspection",
    tag: "INDUSTRIAL",
    desc: "Powerline, tower and pipeline inspection with AI-assisted defect flagging. No scaffolding, no shutdown, no risk to a climber.",
    stat: "0 downtime",
    statLabel: "OPERATIONAL IMPACT",
    Icon: IconInspect,
    accent: ACCENTS.signal,
  },
  {
    id: "fleet",
    title: "Custom Fleet Deployment",
    tag: "ENTERPRISE",
    desc: "End-to-end fleet design, DGCA clearance paperwork and certified remote-pilot staffing for organisations running their own operations.",
    stat: "18 states",
    statLabel: "CLEARANCE COVERAGE",
    Icon: IconFleet,
    accent: ACCENTS.violet,
  },
]

export default function Services() {
  const [openId, setOpenId] = useState(SERVICES[0].id)

  return (
    <section id="services" className="relative py-28 md:py-36 bg-void/40 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16 items-end">
            <div className="md:col-span-8">
              <span className="hud-text text-[11px] text-signal tracking-[0.4em]">// 001 OPERATIONS</span>
              <h2 className="text-4xl md:text-6xl font-black text-mist mt-3">
                SIX WAYS WE
                <br />
                <span className="gradient-text">TAKE TO THE AIR</span>
              </h2>
            </div>
            <p className="md:col-span-4 text-mist text-sm md:text-right">
              Every mission is flight-planned, insured and flown by a
              DGCA-certified remote pilot. Nothing here is a stock photo.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-t border-line">
            {SERVICES.map((s) => {
              const open = openId === s.id
              return (
                <div key={s.id} className="border-b border-line">
                  <motion.button
                    type="button"
                    data-cursor-hover
                    onClick={() => setOpenId(open ? "" : s.id)}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    style={{ "--accent": s.accent.hex } as CSSProperties}
                    className="w-full flex items-center gap-6 py-6 md:py-8 text-left group"
                  >
                    <span className="hud-text text-[11px] text-mist tracking-[0.2em] w-20 shrink-0 hidden sm:block">
                      {s.tag}
                    </span>
                    <motion.div whileHover={{ rotate: 8, scale: 1.1 }} transition={{ duration: 0.3 }}>
                      <s.Icon
                        className="shrink-0 transition-colors text-mist accent-on-hover"
                        style={open ? { color: s.accent.hex } : undefined}
                        active={open}
                        hex={s.accent.hex}
                      />
                    </motion.div>
                    <h3
                      className={`text-xl md:text-3xl font-bold transition-colors flex-1 ${
                        open ? "gradient-text" : "accent-on-hover"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <span
                      className="hud-text text-lg shrink-0 transition-all duration-300"
                      style={{
                        transform: open ? "rotate(45deg)" : "rotate(0deg)",
                        color: open ? s.accent.hex : "var(--color-mist)",
                      }}
                    >
                      +
                    </span>
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 md:pl-[6.5rem]">
                          <p className="md:col-span-8 text-mist text-sm md:text-base leading-relaxed">
                            {s.desc}
                          </p>
                          <div className="md:col-span-4 flex md:justify-end items-center gap-3">
                            <div className="text-right">
                              <div className={`hud-text text-2xl md:text-3xl font-black ${s.accent.text}`}>{s.stat}</div>
                              <div className="hud-text text-[10px] text-mist tracking-[0.2em] mt-1">
                                {s.statLabel}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type IconProps = { className?: string; active?: boolean; hex?: string; style?: CSSProperties }

function IconSurvey({ className, active, hex = "#45e0c4", style }: IconProps) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className={className} style={style}>
      <path d="M4 26 L13 8 L21 20 L26 12 L30 26" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="13" cy="8" r="1.8" fill={active ? hex : "currentColor"} />
      <circle cx="26" cy="12" r="1.8" fill={active ? hex : "currentColor"} />
      <path d="M4 30 H30" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
    </svg>
  )
}
function IconAgri({ className, active, hex = "#45e0c4", style }: IconProps) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className={className} style={style}>
      <path d="M17 30 C17 30 8 24 8 15 C8 10 12 7 17 10 C22 7 26 10 26 15 C26 24 17 30 17 30Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M17 30 V16" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="9" r="2" fill={active ? hex : "currentColor"} />
    </svg>
  )
}
function IconWatch({ className, active, hex = "#45e0c4", style }: IconProps) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className={className} style={style}>
      <ellipse cx="17" cy="17" rx="14" ry="8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="17" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="17" r="1.4" fill={active ? hex : "currentColor"} />
      <path d="M3 17 H1M33 17 H31" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
function IconFilm({ className, active, hex = "#45e0c4", style }: IconProps) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className={className} style={style}>
      <rect x="4" y="10" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M22 15 L30 11 V23 L22 19" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="13" cy="17" r="2.4" fill={active ? hex : "currentColor"} />
    </svg>
  )
}
function IconInspect({ className, active, hex = "#45e0c4", style }: IconProps) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className={className} style={style}>
      <path d="M6 30 L6 12 L17 4 L28 12 L28 30" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 20 H28" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
      <circle cx="17" cy="16" r="2.2" fill={active ? hex : "currentColor"} />
    </svg>
  )
}
function IconFleet({ className, active, hex = "#45e0c4", style }: IconProps) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className={className} style={style}>
      <circle cx="11" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="23" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="24" r="3.4" stroke="currentColor" strokeWidth="1.6" fill={active ? `${hex}26` : "none"} />
      <path d="M13.5 15.5 L15 21.5M20.5 15.5 L19 21.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
