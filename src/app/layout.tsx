import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sky Eye Technology | Unmanned Aerial Systems",
  description:
    "Sky Eye Technology: drone manufacturing, aerial services and a pilot academy, built and flown in India.",
  icons: {
    icon: "/favicon.jpeg",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;0,700;0,900;1,500;1,600&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
