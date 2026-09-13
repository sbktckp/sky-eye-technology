const LOG = [
  "MSN-0472 · ORTHOMOSAIC SURVEY · KEONJHAR IRON BELT",
  "MSN-0473 · THERMAL PATROL · CHILIKA LAKE PERIMETER",
  "MSN-0474 · CROP SCAN · MULTISPECTRAL · BALASORE",
  "MSN-0475 · TOWER INSPECTION · 400kV LINE · ANGUL",
  "MSN-0476 · CINEMA CAPTURE · 6K RAW · KONARK",
  "MSN-0477 · FLEET HANDOVER · 6 UNITS · BHUBANESWAR",
]

export default function FlightTicker() {
  const line = [...LOG, ...LOG]
  return (
    <div className="relative border-y border-line bg-panel/60 overflow-hidden py-3">
      <div
        className="flex whitespace-nowrap"
        style={{ animation: "ticker-scroll 42s linear infinite" }}
      >
        {line.map((item, i) => (
          <span key={i} className="hud-text text-[11px] tracking-[0.2em] text-mist px-8 flex items-center gap-3">
            <span className="text-signal">◆</span>
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
