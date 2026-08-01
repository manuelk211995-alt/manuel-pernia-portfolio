import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'

const PARTICLE_COUNT = 15000
const GLOW_RADIUS = 15
const REPULSE_FORCE = 0.03
const MAX_COLOR_MIX = 0.9
const SPRING = 0.015
const DAMPING = 0.94
const IMAGE_MARGIN = 160

export default function ParticleBackground() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    })
    renderer.setClearColor('#000000', 1)
    renderer.domElement.style.position = 'absolute'
    renderer.domElement.style.inset = '0'
    renderer.domElement.style.pointerEvents = 'none'
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 3000)
    camera.position.z = 60

    const setSize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const pixelRatio = Math.min(window.devicePixelRatio, 2)
      renderer.setSize(width, height)
      renderer.setPixelRatio(pixelRatio)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    setSize()

    const aspect = window.innerWidth / window.innerHeight
    const spreadX = 44 * aspect
    const spreadY = 40
    const spreadZ = 30

    // ---- PARTICLES ----
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const originals = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)
    const baseColor = new THREE.Color(0x000000)
    const glowColor = new THREE.Color('#c9e2ff')

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 2 * spreadX
      const y = (Math.random() - 0.5) * 2 * spreadY
      const z = (Math.random() - 0.5) * 2 * spreadZ
      positions[i * 3] = originals[i * 3] = x
      positions[i * 3 + 1] = originals[i * 3 + 1] = y
      positions[i * 3 + 2] = originals[i * 3 + 2] = z
      colors[i * 3] = baseColor.r
      colors[i * 3 + 1] = baseColor.g
      colors[i * 3 + 2] = baseColor.b
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.55,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // ---- POST-PROCESSING ----
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.6,
      0.12,
      0.55,
    )
    composer.addPass(bloomPass)
    composer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    composer.setSize(window.innerWidth, window.innerHeight)

    // ---- MOUSE INTERACTION ----
    const pointer = new THREE.Vector2()
    const raycaster = new THREE.Raycaster()
    const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const mousePoint = new THREE.Vector3()
    const mouseScreen = new THREE.Vector2()
    const heroImage = document.querySelector<HTMLElement>('img[data-hero]')
    let pointerInside = false

    const onPointerMove = (event: MouseEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1
      mouseScreen.set(event.clientX, event.clientY)
      raycaster.setFromCamera(pointer, camera)
      pointerInside = true
      raycaster.ray.intersectPlane(interactionPlane, mousePoint)
    }
    const onPointerLeave = () => {
      pointerInside = false
    }
    window.addEventListener('mousemove', onPointerMove)
    document.documentElement.addEventListener('mouseleave', onPointerLeave)

    // ---- ANIMATION LOOP ----
    const clock = new THREE.Clock()
    let rafId = 0
    let activity = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 1 / 30)
      const step = delta * 60

      const active = pointerInside
      activity += ((active ? 1 : 0) - activity) * 0.08

      let imageMask = 1
      if (heroImage) {
        const rect = heroImage.getBoundingClientRect()
        const dx = Math.max(rect.left - mouseScreen.x, mouseScreen.x - rect.right, 0)
        const dy = Math.max(rect.top - mouseScreen.y, mouseScreen.y - rect.bottom, 0)
        const dist = Math.sqrt(dx * dx + dy * dy)
        const t = Math.min(dist / IMAGE_MARGIN, 1)
        imageMask = t * t * (3 - 2 * t)
      }

      const pos = particleGeometry.attributes.position.array as Float32Array
      const col = particleGeometry.attributes.color.array as Float32Array

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3
        const ox = originals[i3]
        const oy = originals[i3 + 1]
        const oz = originals[i3 + 2]
        let px = pos[i3]
        let py = pos[i3 + 1]
        let pz = pos[i3 + 2]
        let vx = velocities[i3]
        let vy = velocities[i3 + 1]
        let vz = velocities[i3 + 2]

        vx += (ox - px) * SPRING * step
        vy += (oy - py) * SPRING * step
        vz += (oz - pz) * SPRING * step

        let mix = 0
        if (active) {
          const dx = px - mousePoint.x
          const dy = py - mousePoint.y
          const dz = pz - mousePoint.z
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
          if (dist < GLOW_RADIUS) {
            const t = 1 - dist / GLOW_RADIUS
            const falloff = t * t
            const invDist = 1 / (dist + 0.001)
            const force = REPULSE_FORCE * falloff * step * imageMask
            vx += dx * invDist * force
            vy += dy * invDist * force
            vz += dz * invDist * force
            mix = falloff * MAX_COLOR_MIX * activity * imageMask
          }
        }

        vx *= DAMPING ** step
        vy *= DAMPING ** step
        vz *= DAMPING ** step

        px += vx
        py += vy
        pz += vz
        pos[i3] = px
        pos[i3 + 1] = py
        pos[i3 + 2] = pz

        col[i3] = baseColor.r + (glowColor.r - baseColor.r) * mix
        col[i3 + 1] = baseColor.g + (glowColor.g - baseColor.g) * mix
        col[i3 + 2] = baseColor.b + (glowColor.b - baseColor.b) * mix
      }

      particleGeometry.attributes.position.needsUpdate = true
      particleGeometry.attributes.color.needsUpdate = true

      particleMaterial.opacity = 0.85 * activity

      composer.render()
    }
    rafId = requestAnimationFrame(animate)

    const onResize = () => {
      setSize()
      composer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      composer.setSize(window.innerWidth, window.innerHeight)
      bloomPass.resolution.set(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onPointerMove)
      document.documentElement.removeEventListener('mouseleave', onPointerLeave)
      window.removeEventListener('resize', onResize)

      particleGeometry.dispose()
      particleMaterial.dispose()
      composer.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  )
}
