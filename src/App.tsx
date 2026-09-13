"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import LoadingScreen from "@/components/LoadingScreen"
import DroneCursor from "@/components/DroneCursor"
import DroneField from "@/components/DroneField"
import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import FlightTicker from "@/components/FlightTicker"
import Services from "@/components/Services"
import Academy from "@/components/Academy"
import Manufacturing from "@/components/Manufacturing"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <DroneCursor />
      <DroneField />
      <div className="noise" />

      {!loading && (
        <div className="relative z-10">
          <Nav />
          <Hero />
          <FlightTicker />
          <Services />
          <Academy />
          <Manufacturing />
          <CTA />
          <Footer />
        </div>
      )}
    </>
  )
}

export default App
