import { useEffect, useRef, useState } from "react"

// A targeting reticle, not a decorative ring: in free flight it behaves
// like a banking drone (tilts into its own velocity), and the instant it
// crosses an interactive element it snaps its four corner brackets to
// that element's actual bounding box: a lock-on, not a hover glow.

export default function DroneCursor() {
  const bodyRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)
  const cornersRef = useRef<HTMLDivElement>(null)
  const [locked, setLocked] = useState(false)
  const [label, setLabel] = useState("")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return

    const pos = { x: -100, y: -100 }
    const eased = { x: -100, y: -100 }
    const prev = { x: -100, y: -100 }
    let lockedTarget: HTMLElement | null = null
    const box = { x: 0, y: 0, w: 40, h: 40, on: 0 }

    const findTarget = (el: HTMLElement | null) =>
      el?.closest<HTMLElement>("a, button, [data-cursor-hover]") ?? null

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      setVisible(true)
      const t = findTarget(e.target as HTMLElement)
      lockedTarget = t
      setLocked(Boolean(t))
      setLabel(t?.dataset.cursorLabel ?? (t ? "TARGET" : ""))
    }
    const onLeaveWindow = () => setVisible(false)

    let raf = 0
    const tick = () => {
      prev.x = eased.x
      prev.y = eased.y
      eased.x += (pos.x - eased.x) * 0.18
      eased.y += (pos.y - eased.y) * 0.18
      const vx = eased.x - prev.x

      box.on += ((lockedTarget ? 1 : 0) - box.on) * 0.22

      if (lockedTarget) {
        const r = lockedTarget.getBoundingClientRect()
        const pad = 10
        box.x += (r.left - pad - box.x) * 0.35
        box.y += (r.top - pad - box.y) * 0.35
        box.w += (r.width + pad * 2 - box.w) * 0.35
        box.h += (r.height + pad * 2 - box.h) * 0.35
      } else {
        box.w += (40 - box.w) * 0.2
        box.h += (40 - box.h) * 0.2
        box.x += (eased.x - box.w / 2 - box.x) * 0.3
        box.y += (eased.y - box.h / 2 - box.y) * 0.3
      }

      if (bodyRef.current) {
        bodyRef.current.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0) translate(-50%, -50%)`
      }
      if (svgRef.current) {
        const bank = Math.max(-26, Math.min(26, vx * 2.2))
        svgRef.current.style.transform = `rotate(${bank}deg)`
        svgRef.current.style.opacity = String(0.55 + box.on * 0.45)
      }
      if (cornersRef.current) {
        cornersRef.current.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`
        cornersRef.current.style.width = `${box.w}px`
        cornersRef.current.style.height = `${box.h}px`
        cornersRef.current.style.opacity = String(box.on)
      }
      if (readoutRef.current) {
        readoutRef.current.style.transform = `translate3d(${eased.x + 22}px, ${eased.y + 18}px, 0)`
        readoutRef.current.style.opacity = String(Math.min(1, Math.abs(vx) / 3))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseleave", onLeaveWindow)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseleave", onLeaveWindow)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null

  return (
    <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.25s" }}>
      {/* velocity readout, only appears while actually moving */}
      <div
        ref={readoutRef}
        className="fixed top-0 left-0 z-[999] pointer-events-none hud-text text-[9px] text-signal/70 tracking-widest"
        style={{ willChange: "transform" }}
      >
        {label}
      </div>

      {/* lock-on corner brackets, sized to the hovered element */}
      <div
        ref={cornersRef}
        className="fixed top-0 left-0 z-[999] pointer-events-none"
        style={{ willChange: "transform, width, height", opacity: 0 }}
      >
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ overflow: "visible" }}>
          {[
            "M4 16 V4 H16",
            "M84 4 H96 V16",
            "M96 84 V96 H84",
            "M16 96 H4 V84",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              vectorEffect="non-scaling-stroke"
              stroke="#45e0c4"
              strokeWidth="2"
              fill="none"
            />
          ))}
        </svg>
      </div>

      {/* the drone body itself, banks with lateral velocity */}
      <div ref={bodyRef} className="fixed top-0 left-0 z-[999] pointer-events-none" style={{ willChange: "transform" }}>
        <svg ref={svgRef} width="26" height="26" viewBox="0 0 26 26" style={{ transition: "opacity 0.2s" }}>
          <line x1="13" y1="13" x2="3" y2="5" stroke="#45e0c4" strokeWidth="1.3" opacity="0.8" />
          <line x1="13" y1="13" x2="23" y2="5" stroke="#45e0c4" strokeWidth="1.3" opacity="0.8" />
          <line x1="13" y1="13" x2="3" y2="21" stroke="#45e0c4" strokeWidth="1.3" opacity="0.8" />
          <line x1="13" y1="13" x2="23" y2="21" stroke="#45e0c4" strokeWidth="1.3" opacity="0.8" />
          {[[3, 5], [23, 5], [3, 21], [23, 21]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.4" fill="none" stroke="#45e0c4" strokeWidth="1.2" />
          ))}
          <rect x="9" y="9" width="8" height="8" rx="2" fill="#06141b" stroke="#45e0c4" strokeWidth="1.4" />
          <circle cx="13" cy="13" r="1.6" fill={locked ? "#ff7a59" : "#45e0c4"} />
        </svg>
      </div>
    </div>
  )
}
