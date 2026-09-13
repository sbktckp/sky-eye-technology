import { useEffect, useState } from "react"
import type { CSSProperties } from "react"
import logo from "@/assets/logo.jpeg"

const LINKS = [
  { href: "#services", label: "Services", accent: "#45e0c4" },
  { href: "#academy", label: "Academy", accent: "#b18cff" },
  { href: "#manufacturing", label: "Manufacturing", accent: "#ff7a59" },
  { href: "#about", label: "About", accent: "#ffc65c" },
  { href: "#contact", label: "Contact", accent: "#45e0c4" },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(6,20,27,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(69,224,196,0.15)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a href="#top" className="flex items-center gap-3" data-cursor-hover>
          <img src={logo} alt="Sky Eye Technology" className="h-9 w-9 object-contain invert" />
          <span className="hud-text text-sm tracking-[0.25em] text-mist">
            SKY EYE <span className="gradient-text">TECHNOLOGY</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor-hover
              style={{ "--accent": l.accent } as CSSProperties}
              className="link-sweep self-accent-hover hud-text text-[11px] tracking-[0.2em] text-mist transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          data-cursor-hover
          className="invert-on-hover glow-pulse hud-text text-[11px] tracking-[0.2em] border border-signal text-signal px-4 py-2 hover:bg-signal transition-colors"
        >
          DEPLOY →
        </a>
      </div>
    </header>
  )
}
