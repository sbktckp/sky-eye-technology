import logo from "@/assets/logo.jpeg"

export default function Footer() {
  return (
    <footer id="about" className="bg-void/40 border-t border-line py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Sky Eye Technology" className="h-8 w-8 object-contain invert" />
          <div>
            <div className="hud-text text-sm tracking-[0.2em] text-signal">SKY EYE TECHNOLOGY PVT LTD</div>
            <div className="text-mist text-xs mt-1">Design · Manufacture · Deploy · Train</div>
          </div>
        </div>

        <div className="flex gap-8 hud-text text-[11px] tracking-[0.2em] text-mist">
          <a href="#services" data-cursor-hover className="hover:text-signal transition-colors">SERVICES</a>
          <a href="#academy" data-cursor-hover className="hover:text-signal transition-colors">ACADEMY</a>
          <a href="#manufacturing" data-cursor-hover className="hover:text-signal transition-colors">MANUFACTURING</a>
        </div>

        <div className="hud-text text-[10px] text-mist tracking-[0.15em]">
          © {new Date().getFullYear()} SKY EYE TECHNOLOGY · ALL SYSTEMS OPERATIONAL
        </div>
      </div>
    </footer>
  )
}
