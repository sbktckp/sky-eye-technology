import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const BOOT_LINES = [
  "INITIALIZING SKY EYE CORE...",
  "CALIBRATING GYROSCOPE............ OK",
  "ARMING ROTORS 1-4................ OK",
  "ESTABLISHING SATELLITE UPLINK.... OK",
  "LOADING VISION MODULE............ OK",
  "GPS LOCK ACQUIRED................ 14 SATS",
  "SYSTEMS NOMINAL. CLEARED FOR TAKEOFF",
]

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [lineIndex, setLineIndex] = useState(0)
  const [takeoff, setTakeoff] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const duration = 2600
    let raf = 0
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setProgress(p)
      setLineIndex(Math.floor(p * (BOOT_LINES.length - 1)))
      if (p < 1) raf = requestAnimationFrame(step)
      else {
        setTimeout(() => setTakeoff(true), 250)
        setTimeout(onDone, 1300)
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pct = Math.floor(progress * 100)

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[1000] bg-void flex flex-col items-center justify-center overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* grid backdrop */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(69,224,196,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(69,224,196,0.15) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

        {/* radar sweep */}
        <div className="absolute" style={{ width: 520, height: 520 }}>
          <div
            className="absolute inset-0 rounded-full"
            style={{ border: "1px solid rgba(69,224,196,0.15)" }}
          />
          <div
            className="absolute rounded-full"
            style={{ inset: 60, border: "1px solid rgba(69,224,196,0.12)" }}
          />
          <div
            className="absolute rounded-full"
            style={{ inset: 120, border: "1px solid rgba(69,224,196,0.1)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              animation: "radar-sweep 2.4s linear infinite",
              background:
                "conic-gradient(from 0deg, rgba(69,224,196,0.35), transparent 30%)",
              borderRadius: "50%",
              maskImage: "radial-gradient(circle, black 60%, transparent 100%)",
            }}
          />
        </div>

        {/* drone taking off */}
        <motion.div
          animate={
            takeoff
              ? { y: -600, opacity: 0, scale: 0.6 }
              : { y: [0, -8, 0] }
          }
          transition={
            takeoff
              ? { duration: 1, ease: "easeIn" }
              : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative z-10 mb-8"
        >
          <DroneGlyph />
        </motion.div>

        {!takeoff && (
          <div className="relative z-10 flex flex-col items-center gap-6 px-6 w-full max-w-md">
            <h1 className="gradient-text hud-text text-xl md:text-2xl tracking-[0.3em] text-center">
              SKY EYE TECHNOLOGY
            </h1>

            <div className="w-full h-[2px] bg-line relative overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full bg-signal"
                style={{ width: `${pct}%`, boxShadow: "0 0 12px rgba(69,224,196,0.8)" }}
              />
            </div>

            <div className="w-full flex justify-between hud-text text-[11px] text-mist">
              <span>ALT: {(pct * 3.2).toFixed(0)}m</span>
              <span className="text-signal">{pct}%</span>
              <span>SIG: {pct > 20 ? "▮▮▮▮" : "▮▯▯▯"}</span>
            </div>

            <div className="h-5 overflow-hidden w-full text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={lineIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="hud-text text-[11px] text-sky tracking-widest"
                >
                  {BOOT_LINES[lineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        )}

        {takeoff && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hud-text text-signal text-sm tracking-[0.4em] absolute bottom-16"
          >
            LIFTOFF
          </motion.p>
        )}

        
      </motion.div>
    </AnimatePresence>
  )
}

function DroneGlyph() {
  return (
    <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
      {[[15, 15], [85, 15], [15, 85], [85, 85]].map(([cx, cy], i) => (
        <g key={i}>
          <line x1="50" y1="50" x2={cx} y2={cy} stroke="#45e0c4" strokeWidth="2" opacity="0.7" />
          <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: "propeller-spin 0.5s linear infinite" }}>
            <ellipse cx={cx} cy={cy} rx="13" ry="3" fill="#45e0c4" opacity="0.55" />
            <ellipse cx={cx} cy={cy} rx="3" ry="13" fill="#45e0c4" opacity="0.55" />
          </g>
          <circle cx={cx} cy={cy} r="4" fill="#06141b" stroke="#45e0c4" strokeWidth="1.5" />
        </g>
      ))}
      <rect x="38" y="38" width="24" height="24" rx="4" fill="#11212d" stroke="#45e0c4" strokeWidth="2" />
      <circle cx="50" cy="50" r="3" fill="#45e0c4">
        <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
