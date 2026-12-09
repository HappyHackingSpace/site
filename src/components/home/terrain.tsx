'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import meta from '../../../public/geo/terrain.json'

export type TerrainLabel = {
  id: string
  u: number
  v: number
  title: string
  lines?: string[]
  href?: string
  primary?: boolean
}

type Readout = { x: number; y: number; lat: number; lon: number; elevation: number } | null

const W = 10
// Real relief is ~2.3 km over ~180 km; exaggerate it so the Taurus reads as mountains.
const H = 0.95
const G = meta.grid
const FLAG = new THREE.Color('#ffd82b')
const BG = '#08090b'

const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
const [nwLon, nwLat] = meta.bounds.nw
const [seLon, seLat] = meta.bounds.se
const toLonLat = (u: number, v: number) => {
  const y = mercY(nwLat) + (mercY(seLat) - mercY(nwLat)) * v
  return { lon: nwLon + (seLon - nwLon) * u, lat: (2 * Math.atan(Math.exp(y)) - Math.PI / 2) * (180 / Math.PI) }
}
const toMeters = (h: number) => meta.minElevation + (h / 255) * (meta.maxElevation - meta.minElevation)

function sampler(heights: Uint8Array) {
  return (u: number, v: number) => {
    const x = Math.min(Math.max(u, 0), 1) * (G - 1)
    const y = Math.min(Math.max(v, 0), 1) * (G - 1)
    const x0 = Math.floor(x), y0 = Math.floor(y)
    const x1 = Math.min(x0 + 1, G - 1), y1 = Math.min(y0 + 1, G - 1)
    const fx = x - x0, fy = y - y0
    const at = (a: number, b: number) => heights[b * G + a]
    return (at(x0, y0) * (1 - fx) + at(x1, y0) * fx) * (1 - fy) + (at(x0, y1) * (1 - fx) + at(x1, y1) * fx) * fy
  }
}

const world = (u: number, v: number, h: number, lift = 0) =>
  new THREE.Vector3((u - 0.5) * W, (h / 255) * H + lift, (v - 0.5) * W)

// The river label sits on the river itself, wherever the data puts it.
function riverPoint(u: number) {
  const pts = meta.tigris.flat()
  const [pu, pv] = pts.reduce((best, p) => (Math.abs(p[0] - u) < Math.abs(best[0] - u) ? p : best))
  return { u: pu, v: pv }
}

/** Highest point inside a box of the map, used to place peak labels from the data itself. */
export function peak(heights: Uint8Array, box: [number, number, number, number]) {
  let best = { u: 0, v: 0, h: -1 }
  for (let y = Math.floor(box[1] * G); y < box[3] * G; y++)
    for (let x = Math.floor(box[0] * G); x < box[2] * G; x++)
      if (heights[y * G + x] > best.h) best = { u: x / (G - 1), v: y / (G - 1), h: heights[y * G + x] }
  return { ...best, meters: toMeters(best.h) }
}

export function Terrain({ labels }: { labels: TerrainLabel[] }) {
  const host = useRef<HTMLDivElement>(null)
  const labelEls = useRef(new Map<string, HTMLElement>())
  const [peaks, setPeaks] = useState<TerrainLabel[]>([])
  const [readout, setReadout] = useState<Readout>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let disposed = false
    let frame = 0
    const cleanups: (() => void)[] = []

    fetch('/geo/terrain.bin')
      .then(r => r.arrayBuffer())
      .then(buf => {
        if (disposed) return
        const heights = new Uint8Array(buf)
        const sample = sampler(heights)
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches

        const karacadag = peak(heights, [0.08, 0.5, 0.32, 0.85])
        const landmarks: TerrainLabel[] = [
          {
            id: 'karacadag',
            u: karacadag.u,
            v: karacadag.v,
            title: 'Karacadağ',
            lines: [`${Math.round(karacadag.meters).toLocaleString('en')} m, shield volcano`]
          },
          { id: 'taurus', u: 0.62, v: 0.1, title: 'Southeastern Taurus', lines: ['the northern wall of Mesopotamia'] },
          { id: 'tigris', ...riverPoint(0.58), title: 'Dicle / Tigris', lines: ['flows south toward where writing began'] }
        ]
        setPeaks(landmarks)
        const placed = [...labels, ...landmarks]

        const scene = new THREE.Scene()
        scene.fog = new THREE.Fog(BG, 6, 15)
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60)
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
        el.appendChild(renderer.domElement)
        renderer.domElement.style.display = 'block'

        // Ridgelines: one line per terrain row, so the land reads like a plotter drawing.
        const step = innerWidth < 768 ? 3 : 2
        const ridge: number[] = []
        const ridgeColor: number[] = []
        for (let r = 0; r < G; r += step) {
          for (let c = 0; c < G - 1; c++) {
            for (const cc of [c, c + 1]) {
              const h = heights[r * G + cc]
              const p = world(cc / (G - 1), r / (G - 1), h)
              ridge.push(p.x, p.y, p.z)
              const k = 0.22 + (h / 255) * 0.78
              ridgeColor.push(k * 0.92, k * 0.9, k * 0.86)
            }
          }
        }
        const ridgeGeo = new THREE.BufferGeometry()
        ridgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(ridge, 3))
        ridgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(ridgeColor, 3))
        const ridgeMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55, fog: true })
        scene.add(new THREE.LineSegments(ridgeGeo, ridgeMat))

        // The Tigris as a tube whose shader moves light downstream.
        const riverMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { t: { value: 0 }, color: { value: FLAG } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader:
            'uniform float t; uniform vec3 color; varying vec2 vUv; void main(){ float d = fract(vUv.x * 14.0 - t * 0.35); float glow = 0.35 + 0.65 * smoothstep(0.75, 1.0, d); gl_FragColor = vec4(color, glow); }'
        })
        for (const seg of meta.tigris) {
          if (seg.length < 2) continue
          const pts = seg.map(([u, v]) => world(u, v, sample(u, v), 0.035))
          const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 4, 0.018, 6)
          scene.add(new THREE.Mesh(tube, riverMat))
        }

        // Diyarbakır: a beacon and a ring that keeps broadcasting.
        const [hu, hv] = meta.hhs
        const base = world(hu, hv, sample(hu, hv), 0.02)
        const beacon = new THREE.Mesh(
          new THREE.CylinderGeometry(0.006, 0.006, 1.1, 6),
          new THREE.MeshBasicMaterial({ color: FLAG, transparent: true, opacity: 0.9 })
        )
        beacon.position.copy(base).add(new THREE.Vector3(0, 0.55, 0))
        scene.add(beacon)
        const rings = [0, 1, 2].map(i => {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.96, 1, 64),
            new THREE.MeshBasicMaterial({ color: FLAG, transparent: true, side: THREE.DoubleSide, depthWrite: false })
          )
          ring.rotation.x = -Math.PI / 2
          ring.position.copy(base)
          ring.userData.offset = i / 3
          scene.add(ring)
          return ring
        })

        // Invisible relief for pointer reads.
        const pick = new THREE.PlaneGeometry(W, W, 99, 99)
        pick.rotateX(-Math.PI / 2)
        const pos = pick.attributes.position
        for (let i = 0; i < pos.count; i++) {
          const u = pos.getX(i) / W + 0.5, v = pos.getZ(i) / W + 0.5
          pos.setY(i, (sample(u, v) / 255) * H)
        }
        const pickMesh = new THREE.Mesh(pick, new THREE.MeshBasicMaterial({ visible: false }))
        scene.add(pickMesh)
        const probe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.004, 0.004, 0.4, 4),
          new THREE.MeshBasicMaterial({ color: '#ffffff' })
        )
        probe.visible = false
        scene.add(probe)

        const target = new THREE.Vector3(base.x, 0.2, base.z - 0.6)
        const pointer = new THREE.Vector2(0, 0)
        const ray = new THREE.Raycaster()
        let size = { w: 1, h: 1 }

        const placeLabels = () => {
          for (const l of placed) {
            const node = labelEls.current.get(l.id)
            if (!node) continue
            const p = world(l.u, l.v, sample(l.u, l.v), l.primary ? 1.1 : 0.06).project(camera)
            const x = (p.x * 0.5 + 0.5) * size.w
            const y = (-p.y * 0.5 + 0.5) * size.h
            // Labels never sit under the headline or run off the right edge.
            const underHeadline = size.w >= 768 && x < size.w * 0.62 && y > size.h * 0.36
            const hidden = p.z > 1 || x < 0 || x > size.w - 220 || y < 90 || (!l.primary && underHeadline)
            node.style.transform = `translate3d(${x}px, ${y}px, 0)`
            node.style.opacity = hidden ? '0' : '1'
          }
        }
        const render = (time: number) => {
          const t = still ? 0 : time / 1000
          const swing = Math.sin(t * 0.06) * 0.22 + pointer.x * 0.08
          const radius = 6
          camera.position.set(
            target.x + Math.sin(swing) * radius,
            3.1 - pointer.y * 0.25,
            target.z + Math.cos(swing) * radius
          )
          camera.lookAt(target)
          riverMat.uniforms.t.value = t
          for (const ring of rings) {
            const k = (t * 0.25 + ring.userData.offset) % 1
            ring.scale.setScalar(0.05 + k * 0.9)
            ;(ring.material as THREE.MeshBasicMaterial).opacity = still ? 0.5 : (1 - k) * 0.8
          }
          renderer.render(scene, camera)
          placeLabels()
        }

        const resize = () => {
          size = { w: el.clientWidth, h: el.clientHeight }
          renderer.setSize(size.w, size.h, false)
          renderer.domElement.style.width = '100%'
          renderer.domElement.style.height = '100%'
          camera.aspect = size.w / size.h
          // Keep the valley framed on narrow screens.
          camera.fov = size.w < 768 ? 46 : 32
          // On wide screens, push Diyarbakır right of center so the headline never covers it.
          if (size.w >= 768) camera.setViewOffset(size.w, size.h, -size.w * 0.2, -size.h * 0.06, size.w, size.h)
          else camera.clearViewOffset()
          camera.updateProjectionMatrix()
          render(performance.now())
        }
        const ro = new ResizeObserver(resize)
        ro.observe(el)
        cleanups.push(() => ro.disconnect())

        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect()
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
          const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
          pointer.set(nx, ny)
          ray.setFromCamera(pointer, camera)
          const hit = ray.intersectObject(pickMesh)[0]
          if (!hit) {
            probe.visible = false
            setReadout(null)
          } else {
            const u = hit.point.x / W + 0.5, v = hit.point.z / W + 0.5
            probe.visible = true
            probe.position.copy(hit.point).add(new THREE.Vector3(0, 0.2, 0))
            setReadout({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              ...toLonLat(u, v),
              elevation: toMeters(sample(u, v))
            })
          }
          if (still) render(0)
        }
        const onLeave = () => {
          probe.visible = false
          setReadout(null)
          pointer.set(0, 0)
          if (still) render(0)
        }
        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
        })

        let visible = true
        const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
        io.observe(el)
        cleanups.push(() => io.disconnect())

        if (!still) {
          const loop = (time: number) => {
            if (visible && !document.hidden) render(time)
            frame = requestAnimationFrame(loop)
          }
          frame = requestAnimationFrame(loop)
        }
        setReady(true)

        cleanups.push(() => {
          cancelAnimationFrame(frame)
          scene.traverse(o => {
            if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
              o.geometry.dispose()
              ;(o.material as THREE.Material).dispose()
            }
          })
          renderer.dispose()
          renderer.domElement.remove()
        })
      })

    return () => {
      disposed = true
      cleanups.forEach(c => c())
    }
  }, [labels])

  return (
    <div ref={host} className="absolute inset-0 cursor-crosshair" aria-hidden="true">
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        {[...labels, ...peaks].map(l => (
          <div
            key={l.id}
            ref={node => {
              if (node) labelEls.current.set(l.id, node)
              else labelEls.current.delete(l.id)
            }}
            className="absolute left-0 top-0 opacity-0 will-change-transform"
          >
            {l.primary ? (
              <div className="-translate-y-full pb-1">
                <div className="ml-2 w-64 border-l border-flag bg-[#08090b]/70 py-1.5 pl-3 font-pixel text-[11px] leading-[1.6] text-[#d9d6cf] backdrop-blur-sm">
                  <div className="text-flag">{l.title}</div>
                  {l.lines?.map(line => <div key={line}>{line}</div>)}
                </div>
              </div>
            ) : (
              <div className="flex -translate-x-1 -translate-y-1/2 items-center gap-2 font-pixel text-[11px] leading-tight text-[#a9a59d]">
                <span className="size-1.5 bg-[#d9d6cf]" />
                <span>
                  <span className="text-[#ecE8e0]">{l.title}</span>
                  {l.lines?.map(line => (
                    <span key={line} className="block text-[#7d7a74]">{line}</span>
                  ))}
                </span>
              </div>
            )}
          </div>
        ))}
        {readout && (
          <div
            className="absolute left-0 top-0 font-pixel text-[11px] leading-[1.6] text-[#ecE8e0]"
            style={{ transform: `translate3d(${readout.x + 16}px, ${readout.y + 16}px, 0)` }}
          >
            <div>{readout.lat.toFixed(3)}°N {readout.lon.toFixed(3)}°E</div>
            <div className="text-flag">{Math.round(readout.elevation).toLocaleString('en')} m</div>
          </div>
        )}
      </div>
    </div>
  )
}
