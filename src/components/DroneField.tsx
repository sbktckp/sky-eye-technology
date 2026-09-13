import { useEffect, useRef } from "react"
import * as THREE from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js"

// The site's entire background: a large squadron of low-poly drones
// flying real boid logic (separation / alignment / cohesion, grouped
// into squadrons with a loose leader), rotors actually spinning,
// nav beacons strobing, a deep starfield behind them, and a bloom
// pass so every light source actually glows. One fixed canvas behind
// the whole page. Every section is a translucent pane floating over
// this, not a decoration bolted onto the hero.

const DRONE_COUNT = 62
const SQUADRON_COUNT = 8
const ROTOR_ANGLES = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4]
const ARM_REACH = 0.62

function toNonIndexedAll(parts: THREE.BufferGeometry[]) {
  return parts.map((g) => (g.index ? g.toNonIndexed() : g))
}

function buildFrameGeometry() {
  const parts: THREE.BufferGeometry[] = []

  const body = new THREE.OctahedronGeometry(0.34, 0)
  body.scale(1, 0.42, 1)
  parts.push(body)

  const armGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.25, 5)
  for (const angle of ROTOR_ANGLES) {
    const arm = armGeo.clone()
    arm.rotateZ(Math.PI / 2)
    arm.rotateY(angle)
    parts.push(arm)
  }

  const hubGeo = new THREE.TorusGeometry(0.16, 0.012, 6, 10)
  for (const angle of ROTOR_ANGLES) {
    const h = hubGeo.clone()
    h.rotateX(Math.PI / 2)
    h.translate(Math.cos(angle) * ARM_REACH, 0, Math.sin(angle) * ARM_REACH)
    parts.push(h)
  }

  return mergeGeometries(toNonIndexedAll(parts), false)
}

function buildBladeGeometry() {
  // a flattened lens shape standing in for a motion-blurred rotor disc
  const g = new THREE.CylinderGeometry(0.15, 0.15, 0.01, 8)
  return g
}

function buildBeaconGeometry() {
  return new THREE.SphereGeometry(0.075, 8, 8)
}

function buildStarGeometry(count: number) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const r = 60 + Math.random() * 120
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(Math.random() * 2 - 1)
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) * 0.5 + 5
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 20
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
  return geo
}

export default function DroneField() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x020608, 0.014)

    const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 260)
    camera.position.set(0, 1.5, 15)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xb2bcc2, 1.5))
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(6, 10, 8)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x9fb4c2, 1.0)
    rim.position.set(-8, -4, -6)
    scene.add(rim)

    // ── starfield ──
    const starGeo = buildStarGeometry(900)
    const starMat = new THREE.PointsMaterial({
      color: 0x9ba8ab,
      size: 0.8,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // ── drone frames (body + arms + rotor hubs), one instance each ──
    // Deliberately cool slate-blue, not white: the page's text is a
    // warm ivory, so the two need to sit at different hues or the
    // drones and the type wash into the same "everything is white"
    // read the client called out.
    const frameGeo = buildFrameGeometry()
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x6f8fae,
      emissive: 0x1c3a4d,
      emissiveIntensity: 0.5,
      metalness: 0.35,
      roughness: 0.36,
    })
    const frames = new THREE.InstancedMesh(frameGeo, frameMat, DRONE_COUNT)
    // subtle per-drone hue variance (steel blue -> soft teal -> slate)
    // so the squadron reads as individuals, not one flat cut-out
    frames.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(DRONE_COUNT * 3), 3)
    scene.add(frames)

    // ── spinning rotor blades, 4 per drone, genuinely rotating ──
    const bladeGeo = buildBladeGeometry()
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xaecbdd,
      metalness: 0.15,
      roughness: 0.45,
      transparent: true,
      opacity: 0.85,
    })
    const blades = new THREE.InstancedMesh(bladeGeo, bladeMat, DRONE_COUNT * 4)
    scene.add(blades)

    // ── nav beacons, strobing per-instance via instance color ──
    // Warm amber, the one deliberately warm accent against the cool
    // fleet, so beacons read as a signal, not just another light.
    const beaconGeo = buildBeaconGeometry()
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xffc65c,
      emissive: 0xffc65c,
      emissiveIntensity: 1.1,
      roughness: 0.3,
    })
    const beacons = new THREE.InstancedMesh(beaconGeo, beaconMat, DRONE_COUNT)
    beacons.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(DRONE_COUNT * 3), 3)
    scene.add(beacons)

    // ── bloom composer so beacons + strobes actually glow ──
    // Bloom's internal blur pyramid is the expensive part, and it's
    // blurry by nature, so rendering it at half resolution costs a
    // fraction as much with no visible quality loss.
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2),
      0.55, // strength: softer, dreamier glow
      0.7, // radius: wider, gentler falloff
      0.8 // threshold
    )
    composer.addPass(bloom)
    composer.addPass(new OutputPass())

    type Drone = {
      pos: THREE.Vector3
      vel: THREE.Vector3
      bobPhase: number
      bobSpeed: number
      scale: number
      squadron: number
      strobePhase: number
    }
    const drones: Drone[] = []
    const bounds = { x: 23, y: 12, zNear: 25, zFar: -44 }
    const squadronCenters = Array.from({ length: SQUADRON_COUNT }, () => ({
      dir: Math.random() * Math.PI * 2,
    }))

    for (let i = 0; i < DRONE_COUNT; i++) {
      const squadron = i % SQUADRON_COUNT
      const baseDir = squadronCenters[squadron].dir + (Math.random() - 0.5) * 0.5
      // slow, lazy drift. This is meant to feel like watching clouds,
      // not a swarm in a hurry
      const speed = 0.22 + Math.random() * 0.16
      drones.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * bounds.x * 2,
          (Math.random() - 0.5) * bounds.y * 2 - 1,
          (Math.random() - 0.5) * (bounds.zNear - bounds.zFar) + bounds.zFar
        ),
        vel: new THREE.Vector3(Math.cos(baseDir) * speed, 0, Math.sin(baseDir) * speed),
        bobPhase: Math.random() * Math.PI * 2,
        bobSpeed: 0.22 + Math.random() * 0.22,
        scale: 0.95 + Math.random() * 1.5,
        squadron,
        strobePhase: Math.random() * Math.PI * 2,
      })
    }

    const dummy = new THREE.Object3D()
    const bladeDummy = new THREE.Object3D()
    const tmpColor = new THREE.Color()

    // one-time per-drone tint: variety within the cool blue/teal family
    // (never warm) so the fleet stays a distinct hue-group from the
    // page's warm ivory text, while still reading as individuals
    const FLEET_HUES = [0.56, 0.5, 0.6, 0.53]
    for (let i = 0; i < DRONE_COUNT; i++) {
      const hue = FLEET_HUES[i % FLEET_HUES.length] + (Math.random() - 0.5) * 0.03
      tmpColor.setHSL(hue, 0.32, 0.55 + Math.random() * 0.16)
      frames.setColorAt(i, tmpColor)
    }
    if (frames.instanceColor) frames.instanceColor.needsUpdate = true

    const sep = new THREE.Vector3()
    const align = new THREE.Vector3()
    const cohesion = new THREE.Vector3()

    let scrollT = 0
    let targetScrollT = 0
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight
      targetScrollT = max > 0 ? window.scrollY / max : 0
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    const mouse = { x: 0, y: 0 }
    const mouseTarget = { x: 0, y: 0 }
    const onMouseMove = (e: MouseEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseTarget.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("mousemove", onMouseMove)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      composer.setSize(window.innerWidth, window.innerHeight)
      bloom.setSize(window.innerWidth / 2, window.innerHeight / 2)
    }
    window.addEventListener("resize", onResize)

    // ── adaptive quality: measure real frame cost after warmup and
    // drop bloom (the single most expensive pass) if this device is
    // struggling, rather than assuming everyone has render headroom ──
    let frameCount = 0
    let warmupStart = 0
    let bloomEnabled = true
    let skipBoidFrame = false
    const WARMUP_FRAMES = 40
    const MIN_ACCEPTABLE_FPS = 42

    let raf = 0
    const clock = new THREE.Clock()
    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime

      frameCount++
      if (frameCount === 5) warmupStart = performance.now()
      if (frameCount === WARMUP_FRAMES) {
        const elapsed = performance.now() - warmupStart
        const measuredFps = ((WARMUP_FRAMES - 5) / elapsed) * 1000
        if (measuredFps < MIN_ACCEPTABLE_FPS) {
          bloomEnabled = false
          skipBoidFrame = true
        }
      }

      scrollT += (targetScrollT - scrollT) * 0.035
      mouse.x += (mouseTarget.x - mouse.x) * 0.02
      mouse.y += (mouseTarget.y - mouse.y) * 0.02

      camera.position.y = 1.5 - scrollT * 7
      camera.position.x = mouse.x * 0.8
      camera.rotation.x = -mouse.y * 0.025 + Math.sin(t * 0.04) * 0.015
      camera.rotation.y = -mouse.x * 0.04
      stars.rotation.y = t * 0.004

      // ── simplified boid pass: separation + light squadron cohesion ──
      // On a device that measured slow during warmup, the O(n²)
      // neighbor scan runs on alternating frames only. velocities
      // still get applied every frame, just re-steered half as often.
      const computeBoids = !skipBoidFrame || frameCount % 2 === 0
      for (let i = 0; i < DRONE_COUNT; i++) {
        const d = drones[i]

        if (computeBoids) {
          sep.set(0, 0, 0)
          align.set(0, 0, 0)
          cohesion.set(0, 0, 0)
          let neighbors = 0

          for (let j = 0; j < DRONE_COUNT; j++) {
            if (i === j) continue
            const o = drones[j]
            const dx = d.pos.x - o.pos.x
            const dz = d.pos.z - o.pos.z
            const distSq = dx * dx + dz * dz
            if (distSq < 9 && distSq > 0.0001) {
              sep.x += dx / distSq
              sep.z += dz / distSq
            }
            if (d.squadron === o.squadron && distSq < 400) {
              align.x += o.vel.x
              align.z += o.vel.z
              cohesion.x += o.pos.x
              cohesion.z += o.pos.z
              neighbors++
            }
          }

          if (neighbors > 0) {
            align.multiplyScalar(1 / neighbors)
            cohesion.multiplyScalar(1 / neighbors).sub(d.pos)
          }

          d.vel.x += (sep.x * 0.25 + align.x * 0.015 + cohesion.x * 0.0015) * dt
          d.vel.z += (sep.z * 0.25 + align.z * 0.015 + cohesion.z * 0.0015) * dt

          const speed = Math.hypot(d.vel.x, d.vel.z)
          const maxSpeed = 0.3
          if (speed > maxSpeed) {
            d.vel.x = (d.vel.x / speed) * maxSpeed
            d.vel.z = (d.vel.z / speed) * maxSpeed
          }
        }

        d.pos.x += d.vel.x * dt * 6
        d.pos.z += d.vel.z * dt * 6

        if (d.pos.x > bounds.x) d.pos.x = -bounds.x
        if (d.pos.x < -bounds.x) d.pos.x = bounds.x
        if (d.pos.z > bounds.zNear) d.pos.z = bounds.zFar
        if (d.pos.z < bounds.zFar) d.pos.z = bounds.zNear

        const bob = Math.sin(t * d.bobSpeed + d.bobPhase) * 0.6
        const yaw = Math.atan2(d.vel.x, d.vel.z)

        dummy.position.set(d.pos.x, d.pos.y + bob, d.pos.z)
        dummy.rotation.set(0, yaw, 0)
        dummy.scale.setScalar(d.scale)
        dummy.updateMatrix()
        frames.setMatrixAt(i, dummy.matrix)

        // spinning rotor blades at each of the 4 arm tips
        for (let r = 0; r < 4; r++) {
          const angle = ROTOR_ANGLES[r]
          const localX = Math.cos(angle) * ARM_REACH * d.scale
          const localZ = Math.sin(angle) * ARM_REACH * d.scale
          const worldX = d.pos.x + localX * Math.cos(yaw) + localZ * Math.sin(yaw)
          const worldZ = d.pos.z - localX * Math.sin(yaw) + localZ * Math.cos(yaw)
          bladeDummy.position.set(worldX, d.pos.y + bob, worldZ)
          bladeDummy.rotation.set(0, t * (14 + r) * (r % 2 === 0 ? 1 : -1), 0)
          bladeDummy.scale.setScalar(d.scale)
          bladeDummy.updateMatrix()
          blades.setMatrixAt(i * 4 + r, bladeDummy.matrix)
        }

        // a slow, soft breathing glow instead of a harsh camera-flash strobe
        dummy.position.y += 0.03 * d.scale
        dummy.updateMatrix()
        beacons.setMatrixAt(i, dummy.matrix)
        const breathe = (Math.sin(t * 0.35 + d.strobePhase) + 1) / 2
        const glow = 0.5 + breathe * 0.6
        tmpColor.setRGB(glow, glow, glow)
        beacons.setColorAt(i, tmpColor)
      }
      frames.instanceMatrix.needsUpdate = true
      blades.instanceMatrix.needsUpdate = true
      beacons.instanceMatrix.needsUpdate = true
      if (beacons.instanceColor) beacons.instanceColor.needsUpdate = true

      if (bloomEnabled) composer.render()
      else renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("resize", onResize)
      frameGeo.dispose()
      bladeGeo.dispose()
      beaconGeo.dispose()
      starGeo.dispose()
      frameMat.dispose()
      bladeMat.dispose()
      beaconMat.dispose()
      starMat.dispose()
      composer.dispose()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 30%, #0a1620 0%, #020608 70%)",
      }}
    />
  )
}
