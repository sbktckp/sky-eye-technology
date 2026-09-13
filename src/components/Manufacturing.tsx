import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import Reveal from "./Reveal"

const STAGE_ACCENTS = ["#45e0c4", "#b18cff", "#ff7a59", "#ffc65c", "#45e0c4"]

const STAGES = [
  { step: "01", name: "Design", detail: "CFD-optimized airframes modeled in-house, wind-tunnel verified." },
  { step: "02", name: "Fabricate", detail: "Carbon-fiber weave & 3D-printed composite chassis, cut to tolerance." },
  { step: "03", name: "Assemble", detail: "Precision motor, ESC and flight-controller integration, by hand." },
  { step: "04", name: "Test Flight", detail: "Every unit flown three times before it's cleared to ship." },
  { step: "05", name: "Deploy", detail: "Shipped, or flown direct to mission site by our own pilots." },
]

const STATS = [
  { num: "50+", label: "Drone Models", accent: "#45e0c4" },
  { num: "12,000+", label: "Flight Hours", accent: "#b18cff" },
  { num: "300+", label: "Pilots Trained", accent: "#ff7a59" },
  { num: "18", label: "States Served", accent: "#ffc65c" },
]

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="relative py-28 md:py-36 bg-void/40 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <span className="hud-text text-[11px] text-signal tracking-[0.4em]">// 003 MANUFACTURING</span>
          <h2 className="text-4xl md:text-6xl font-black mt-3 mb-20">
            <span className="gradient-text">BUILT IN-HOUSE</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          {/* build log, left */}
          <div className="md:col-span-5 order-2 md:order-1">
            <ol className="relative border-l border-line pl-8 space-y-10">
              {STAGES.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.08} y={16}>
                  <li className="relative" data-cursor-hover>
                    <span
                      className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-void border-2"
                      style={{
                        borderColor: STAGE_ACCENTS[i],
                        boxShadow: `0 0 10px ${STAGE_ACCENTS[i]}80`,
                      }}
                    />
                    <div className="hud-text text-[11px] tracking-[0.2em] mb-1" style={{ color: STAGE_ACCENTS[i] }}>
                      STAGE {s.step}
                    </div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: STAGE_ACCENTS[i] }}>{s.name}</h3>
                    <p className="text-mist text-sm leading-relaxed max-w-sm">{s.detail}</p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.4}>
              <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-10">
                {STATS.map((s) => (
                  <div key={s.label} data-cursor-hover>
                    <div className="text-3xl font-black hud-text" style={{ color: s.accent }}>
                      <AnimatedStat value={s.num} />
                    </div>
                    <div className="hud-text text-[10px] text-mist tracking-[0.2em] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* annotated blueprint, right */}
          <div className="md:col-span-7 order-1 md:order-2">
            <Reveal delay={0.15}>
              <BlueprintDiagram />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// counts up from 0 to the numeric value once it scrolls into view,
// preserving whatever prefix/suffix surrounds the number ("±2cm", "18")
function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const [display, setDisplay] = useState(value.replace(/[0-9,]/g, (c) => (c === "," ? "" : "0")))

  useEffect(() => {
    if (!inView) return
    const match = value.match(/[0-9,]+/)
    if (!match) {
      setDisplay(value)
      return
    }
    const target = parseInt(match[0].replace(/,/g, ""), 10)
    const prefix = value.slice(0, match.index)
    const suffix = value.slice((match.index ?? 0) + match[0].length)
    const duration = 1200
    const start = performance.now()

    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const current = Math.round(target * eased)
      setDisplay(`${prefix}${current.toLocaleString()}${suffix}`)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return <span ref={ref}>{display}</span>
}

function BlueprintDiagram() {
  return (
    <div className="relative border border-line bg-panel/40 aspect-[4/3] p-6">
      <span className="absolute top-4 left-4 hud-text text-[10px] text-mist tracking-[0.2em]">
        FIG. 01 · SE-X4 HEAVY LIFT FRAME
      </span>
      <span className="absolute top-4 right-4 hud-text text-[10px] text-mist tracking-[0.2em]">
        SCALE 1:4
      </span>

      <svg viewBox="-30 0 460 320" className="w-full h-full">
        {/* dotted grid backing */}
        <defs>
          <pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.6" fill="#4a5c6a" opacity="0.25" />
          </pattern>
        </defs>
        <rect x="-30" width="460" height="320" fill="url(#bp-grid)" />

        {/* airframe, drawn asymmetrically like a real technical sketch */}
        <g stroke="#f5f1e6" strokeWidth="1.2" fill="none" opacity="0.85">
          <line x1="70" y1="90" x2="330" y2="230" />
          <line x1="330" y1="90" x2="70" y2="230" />
          <rect x="168" y="128" width="64" height="64" rx="8" />
          {[[70, 90], [330, 90], [70, 230], [330, 230]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="26" strokeDasharray="3 3" opacity="0.6" />
              <circle cx={cx} cy={cy} r="7" fill="#06141b" stroke="#45e0c4" />
            </g>
          ))}
          <line x1="200" y1="192" x2="200" y2="230" />
          <circle cx="200" cy="238" r="8" stroke="#ffc65c" />
        </g>

        {/* dimension line */}
        <g stroke="#ffc65c" strokeWidth="1">
          <line x1="70" y1="255" x2="330" y2="255" />
          <line x1="70" y1="248" x2="70" y2="262" />
          <line x1="330" y1="248" x2="330" y2="262" />
        </g>
        <text x="200" y="272" textAnchor="middle" fill="#ffc65c" fontSize="10" fontFamily="var(--font-display)" letterSpacing="1">
          612mm WHEELBASE
        </text>

        {/* callout leaders */}
        <g stroke="#45e0c4" strokeWidth="0.8" opacity="0.9">
          <line x1="330" y1="90" x2="368" y2="60" />
          <line x1="200" y1="238" x2="200" y2="290" />
          <line x1="70" y1="204" x2="44" y2="176" />
        </g>
        <text x="368" y="55" textAnchor="end" fill="#45e0c4" fontSize="9" fontFamily="var(--font-display)" letterSpacing="0.5">
          T-MOTOR × 4
        </text>
        <text x="200" y="303" textAnchor="middle" fill="#b18cff" fontSize="9" fontFamily="var(--font-display)" letterSpacing="0.5">
          3-AXIS GIMBAL BAY
        </text>
        <text x="-14" y="171" textAnchor="start" fill="#45e0c4" fontSize="9" fontFamily="var(--font-display)" letterSpacing="0.5">
          CARBON ARM
        </text>
      </svg>

      <span className="absolute bottom-4 left-4 hud-text text-[10px] text-mist tracking-[0.2em]">
        MAX PAYLOAD 6.2kg
      </span>
      <span className="absolute bottom-4 right-4 hud-text text-[10px] text-mist tracking-[0.2em]">
        REV. C · IN-HOUSE
      </span>
    </div>
  )
}
