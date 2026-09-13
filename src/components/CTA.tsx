import Reveal from "./Reveal"

export default function CTA() {
  return (
    <section id="contact" className="relative py-32 md:py-44 bg-panel/40 border-t border-line overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(204,208,207,0.08), transparent 70%)",
        }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Reveal>
          <span className="hud-text text-[11px] text-signal tracking-[0.4em]">// 004 MISSION READY</span>
          <h2 className="text-5xl md:text-7xl font-black text-mist mt-4 mb-6 leading-[0.95]">
            READY FOR <span className="gradient-text">TAKEOFF?</span>
          </h2>
          <p className="text-mist max-w-lg mx-auto mb-10">
            Need a fleet deployed, a drone built to spec, or a pilot trained from scratch?
            Sky Eye Technology is cleared for your mission.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:contact@skyeyetechnology.in"
              data-cursor-hover
              style={{ color: "#06141b" }}
              className="hud-text text-xs tracking-[0.2em] bg-signal px-8 py-4 font-bold hover:bg-white transition-colors"
            >
              REQUEST A DEMO
            </a>
            <a
              href="tel:+910000000000"
              data-cursor-hover
              className="hud-text text-xs tracking-[0.2em] border border-mist/40 text-signal px-8 py-4 hover:border-signal hover:text-signal transition-colors"
            >
              CALL OPERATIONS
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
