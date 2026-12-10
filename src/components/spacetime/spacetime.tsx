'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useLive } from '@/components/live/live'
import { Footprint } from './footprint'
import { isHappening, isMerge, SIZE, simulate, stamp, type Layer, type Seed, type Week } from '@/lib/spacetime-sim'

const LAYER_H = 0.42
const GROW_MS = 4200
// Room for layers that arrive live while the page is open.
const SPARE = 4000

const BG = new THREE.Color('#0a0a0b')
const FLAG = new THREE.Color('#ffd82b')
const SEED = new THREE.Color('#c79f0c')
const HOT = new THREE.Color('#fff4c2')
const OLD = new THREE.Color('#0b0a0a')
const RECENT = new THREE.Color('#24221f')

// Asking for a context up front keeps three.js from throwing on browsers
// without WebGL; the tower is then drawn flat instead.
function hasWebGL() {
  const c = document.createElement('canvas')
  const ctx = c.getContext('webgl2') ?? c.getContext('webgl')
  ctx?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!ctx
}

export function Spacetime({ weeks }: { weeks: Week[] }) {
  const mount = useRef<HTMLDivElement>(null)
  const labels = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const api = useRef<{ drop: (seed: Seed) => void; find: (key: string | null) => void; select: (week: number) => void } | null>(null)
  const tip = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(-1)
  const [dropped, setDropped] = useState<{ text: string; key: string } | null>(null)
  const router = useRouter()
  const { data } = useLive()
  const seen = useRef<Set<string> | null>(null)
  const params = useSearchParams()
  const asked = params.get('who') ?? ''
  const repo = params.get('repo')
  const [who, setWho] = useState(asked)
  // A new ?who= (from `finger` in the terminal, say) replaces what was typed.
  const [lastAsked, setLastAsked] = useState(asked)
  if (asked !== lastAsked) {
    setLastAsked(asked)
    setWho(asked)
  }
  const [pinned, setPinned] = useState(-1)
  // Read by the scene when it is built, so a ?who= link lights up on first paint.
  const lit = useRef<string | null>(null)

  const [gl] = useState(hasWebGL)

  useEffect(() => {
    const el = mount.current
    if (!el || !gl) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = matchMedia('(pointer: coarse)').matches
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setClearColor(BG)
    el.appendChild(renderer.domElement)
    renderer.domElement.style.touchAction = 'pan-y'

    const { layers, grid: finalGrid } = simulate(weeks)
    const grid = finalGrid
    const height = layers.length * LAYER_H

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(28, 1, 1, 2000)
    const target = new THREE.Vector3(0, height * 0.5, 0)
    let dist = height * 2.9
    camera.position.set(dist * 0.72, height * 0.75, dist * 0.7)
    camera.lookAt(target)

    // One instance per live cell, ordered by week so growth is just a count.
    let total = layers.reduce((a, l) => a + l.cells.reduce((s, c) => s + c, 0), 0)
    const mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.66, LAYER_H * 0.7, 0.66),
      // Additive light instead of solid blocks: dense, busy weeks glow, quiet ones fade.
      new THREE.MeshBasicMaterial({ blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
      total + SPARE
    )
    const weekOf = new Uint16Array(total + SPARE)
    // Who dropped the glider each cell came from, and into which repo (0 for
    // neither), plus the colour to go back to after a highlight.
    const ownerOf = new Uint16Array(total + SPARE)
    const repoOf = new Uint16Array(total + SPARE)
    const base = new Float32Array((total + SPARE) * 3)
    const ids = new Map<string, number>()
    const idOf = (key: string) => {
      const k = key.toLowerCase()
      if (!ids.has(k)) ids.set(k, ids.size + 1)
      return ids.get(k)!
    }
    const firstOf: number[] = []
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    let i = 0
    const paint = (layer: Layer, w: number, n: number, seeds: Seed[], live = false) => {
      firstOf[w] = i
      const age = w / Math.max(1, n - 1)
      for (let k = 0; k < SIZE * SIZE; k++) {
        if (!layer.cells[k]) continue
        m.makeTranslation((k % SIZE) - SIZE / 2 + 0.5, w * LAYER_H, Math.floor(k / SIZE) - SIZE / 2 + 0.5)
        mesh.setMatrixAt(i, m)
        const seed = layer.seeded[k] ? seeds[layer.seeded[k] - 1] : undefined
        ownerOf[i] = seed && isMerge(seed) ? idOf(`who:${seed.who}`) : 0
        repoOf[i] = seed && isMerge(seed) ? idOf(`repo:${seed.repo}`) : 0
        if (live) c.copy(HOT)
        else if (seed) c.copy(SEED)
        else c.copy(OLD).lerp(RECENT, age ** 2)
        mesh.setColorAt(i, c)
        c.toArray(base, i * 3)
        weekOf[i++] = w
      }
    }
    layers.forEach((l, w) => paint(l, w, layers.length, weeks[w].seeds))
    firstOf[layers.length] = i
    mesh.count = still ? i : 0
    // The bounds would be computed once while the tower is still empty.
    mesh.frustumCulled = false
    scene.add(mesh)

    // The week under the pointer, outlined.
    const ring = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(SIZE + 1, LAYER_H, SIZE + 1)),
      new THREE.LineBasicMaterial({ color: FLAG, transparent: true, opacity: 0.9 })
    )
    ring.visible = false
    scene.add(ring)
    // Where the universe is now: the plane new work lands on.
    const top = new THREE.LineSegments(ring.geometry, new THREE.LineBasicMaterial({ color: FLAG, transparent: true, opacity: 0.35 }))
    top.position.y = (layers.length - 1) * LAYER_H
    top.visible = still
    scene.add(top)
    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(SIZE + 1, 0.01, SIZE + 1)),
      new THREE.LineBasicMaterial({ color: '#3a3936' })
    )
    frame.position.y = -LAYER_H
    scene.add(frame)

    let controls: OrbitControls | null = null
    if (!coarse) {
      controls = new OrbitControls(camera, renderer.domElement)
      controls.target.copy(target)
      controls.enableZoom = false
      controls.enablePan = false
      controls.enableDamping = true
      controls.minPolarAngle = 0.35
      controls.maxPolarAngle = 1.55
      controls.autoRotate = !still
      controls.autoRotateSpeed = 0.45
      renderer.domElement.style.touchAction = 'pan-y'
    }

    // Year marks sit on one corner of the tower and are projected to HTML each frame.
    const years: { y: number; el: HTMLSpanElement }[] = []
    let lastYear = -1
    weeks.forEach((w, k) => {
      const yr = new Date(w.start).getUTCFullYear()
      if (yr === lastYear) return
      lastYear = yr
      const span = document.createElement('span')
      span.textContent = String(yr)
      span.className = 'absolute left-0 top-0 font-pixel text-[11px] text-ash transition-opacity'
      labels.current?.appendChild(span)
      years.push({ y: k * LAYER_H, el: span })
    })
    const corner = new THREE.Vector3()
    const right = new THREE.Vector3()

    const size = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h)
      camera.aspect = w / h
      // Push the tower right on wide screens so the headline keeps the left.
      if (w > 900) camera.setViewOffset(w, h, -w * 0.18, 0, w, h)
      // On a phone it takes the empty space above the headline instead.
      else camera.setViewOffset(w, h, 0, h * 0.27, w, h)
      dist = height * (w > 900 ? 2.9 : 6.5)
      camera.updateProjectionMatrix()
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(el)

    const ray = new THREE.Raycaster()
    const bounds = new THREE.Box3(new THREE.Vector3(-SIZE / 2, -LAYER_H / 2, -SIZE / 2), new THREE.Vector3(SIZE / 2, height, SIZE / 2))
    const probe = new THREE.Vector3()
    const ndc = new THREE.Vector2()
    let pointer: { x: number; y: number } | null = null
    let hovered = -1
    const onMove = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect()
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top }
      ndc.set((pointer.x / r.width) * 2 - 1, -(pointer.y / r.height) * 2 + 1)
      if (tip.current) {
        tip.current.style.left = `${Math.min(pointer.x + 18, r.width - 300)}px`
        tip.current.style.top = `${Math.min(pointer.y + 18, r.height - 160)}px`
      }
    }
    const onLeave = () => {
      pointer = null
      hovered = -1
      ring.visible = false
      setHover(-1)
    }
    let downAt = { x: 0, y: 0 }
    const onDown = (e: PointerEvent) => (downAt = { x: e.clientX, y: e.clientY })
    const onUp = (e: PointerEvent) => {
      // A drag rotates; only a still click opens the week.
      if (hovered < 0 || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 4) return
      const w = weeks[hovered]
      const ev = w?.seeds.find(isHappening)
      const mg = w?.seeds.find(isMerge)
      if (ev) router.push(`/events/${ev.slug}`)
      else if (mg) router.push(`/projects/${mg.repo}`)
    }
    renderer.domElement.addEventListener('pointermove', onMove)
    renderer.domElement.addEventListener('pointerleave', onLeave)
    renderer.domElement.addEventListener('pointerdown', onDown)
    renderer.domElement.addEventListener('pointerup', onUp)

    let liveWeeks = layers.length
    api.current = {
      drop: seed => {
        if (i + SIZE * SIZE > total + SPARE) return
        const seeded = new Uint16Array(SIZE * SIZE)
        stamp(grid, seed, liveWeeks, seeded)
        paint({ cells: grid, seeded }, liveWeeks, liveWeeks + 1, [seed], true)
        top.position.y = liveWeeks * LAYER_H
        liveWeeks++
        firstOf[liveWeeks] = i
        mesh.count = i
        mesh.instanceMatrix.needsUpdate = true
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
        total = i
      },
      find: key => {
        const id = key ? ids.get(key.toLowerCase()) ?? -1 : 0
        const of = key?.startsWith('repo:') ? repoOf : ownerOf
        for (let k = 0; k < i; k++) {
          c.fromArray(base, k * 3)
          if (id && of[k] === id) c.copy(HOT)
          else if (id) c.multiplyScalar(0.15)
          mesh.setColorAt(k, c)
        }
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      },
      select: w => {
        hovered = w
        ring.visible = w >= 0
        ring.position.y = w * LAYER_H
      }
    }
    api.current.find(lit.current)

    let raf = 0
    let visible = true
    const born = performance.now()
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    let shown = -1

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      if (!still && mesh.count < firstOf[layers.length]) {
        const t = Math.min(1, Math.max(0, (now - born) / GROW_MS))
        const w = Math.floor((1 - (1 - t) ** 3) * layers.length)
        mesh.count = firstOf[w]
        if (counter.current && w !== shown) {
          shown = w
          counter.current.textContent = weeks[Math.min(w, weeks.length - 1)].label
        }
      } else if (counter.current && shown !== -2) {
        shown = -2
        top.visible = true
        counter.current.textContent = 'now'
      }
      controls?.update()
      if (!controls && !still) {
        const a = now * 0.00006
        camera.position.set(Math.sin(a) * dist, height * 0.75, Math.cos(a) * dist)
        camera.lookAt(target)
      }

      if (pointer && mesh.count) {
        // The tower's outer box is enough to pick a week, and far cheaper than
        // testing tens of thousands of instances every frame.
        ray.setFromCamera(ndc, camera)
        bounds.max.y = (weekOf[mesh.count - 1] + 0.5) * LAYER_H
        const hit = ray.ray.intersectBox(bounds, probe)
        const w = hit ? Math.max(0, Math.round(hit.y / LAYER_H)) : -1
        if (w !== hovered) {
          hovered = w
          ring.visible = w >= 0
          ring.position.y = w * LAYER_H
          renderer.domElement.style.cursor = w >= 0 && w < weeks.length ? 'pointer' : 'grab'
          setHover(w < weeks.length ? w : -1)
        }
      }

      const { clientWidth: W, clientHeight: H } = el
      for (const yr of years) {
        // Just left of the tower, whichever way it is turned; the controls own the right.
        right.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(-SIZE * 0.78)
        corner.set(right.x, yr.y, right.z).project(camera)
        const show = yr.y <= (mesh.count ? weekOf[Math.max(0, mesh.count - 1)] : 0) * LAYER_H && corner.z < 1
        yr.el.style.opacity = show ? '1' : '0'
        yr.el.style.transform = `translate(${((corner.x + 1) / 2) * W - 44}px, ${((1 - corner.y) / 2) * H - 8}px)`
      }
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      controls?.dispose()
      mesh.geometry.dispose()
      ;(mesh.material as THREE.Material).dispose()
      renderer.dispose()
      renderer.domElement.remove()
      years.forEach(y => y.el.remove())
      api.current = null
    }
  }, [weeks, router, gl])

  // Anything that happens on GitHub while the page is open lands on top.
  useEffect(() => {
    const items = data?.activity
    if (!items) return
    if (!seen.current) {
      seen.current = new Set(items.map(a => a.id))
      return
    }
    const fresh = items.filter(a => !seen.current!.has(a.id)).reverse()
    for (const a of fresh) {
      seen.current.add(a.id)
      api.current?.drop({ kind: 'merge', repo: a.repo, who: a.who })
      setDropped({ text: `${a.who} ${a.what} ${a.repo}`, key: a.id })
    }
  }, [data])

  // A person's history, straight from the same data the tower was built from.
  const mine = useMemo(() => {
    const login = who.trim().toLowerCase()
    if (!login) return null
    const merges = weeks.flatMap(w => w.seeds.filter(isMerge).filter(s => s.who.toLowerCase() === login).map(s => ({ ...s, at: w.start })))
    return { login: who.trim(), count: merges.length, repos: [...new Set(merges.map(s => s.repo))], since: merges[0]?.at }
  }, [who, weeks])

  // A repository's history: every glider dropped into it, and by how many people.
  const theirs = useMemo(() => {
    if (!repo || who.trim()) return null
    const merges = weeks.flatMap(w => w.seeds.filter(isMerge).filter(s => s.repo.toLowerCase() === repo.toLowerCase()).map(s => ({ ...s, at: w.start })))
    return { repo, count: merges.length, people: new Set(merges.map(s => s.who)).size, since: merges[0]?.at }
  }, [repo, who, weeks])

  useEffect(() => {
    lit.current = mine?.count ? `who:${mine.login}` : theirs?.count ? `repo:${theirs.repo}` : null
    api.current?.find(lit.current)
  }, [mine, theirs])

  useEffect(() => {
    api.current?.select(pinned)
  }, [pinned])

  const shownWeek = hover >= 0 ? hover : pinned
  const w = shownWeek >= 0 ? weeks[shownWeek] : null
  const events = w?.seeds.filter(isHappening) ?? []
  const merges = w?.seeds.filter(isMerge) ?? []
  const repos = [...new Set(merges.map(s => s.repo))]

  return (
    <div className="absolute inset-0">
      {gl ? <div ref={mount} className="absolute inset-0 cursor-grab active:cursor-grabbing" aria-hidden /> : <Footprint weeks={weeks} />}
      <div ref={labels} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden />
      <p className="pointer-events-none absolute right-5 top-24 font-pixel text-[11px] text-ash md:right-8" aria-hidden>
        <span ref={counter}>&nbsp;</span>
      </p>
      <div
        ref={tip}
        className={`pointer-events-none absolute z-10 w-72 rounded-md border border-seam bg-void/90 p-3 text-[13px] shadow-2xl backdrop-blur ${w ? '' : 'hidden'} ${hover < 0 && pinned >= 0 ? '!bottom-[19rem] !left-auto !right-6 !top-auto' : ''}`}
      >
        {w && (
          <>
          <p className="font-pixel text-[11px] text-flag">Week of {w.label}</p>
          {events.length + merges.length === 0 && <p className="mt-2 text-dust">A quiet week. The universe kept running anyway.</p>}
          {events.slice(0, 4).map(s => (
            <p key={s.slug} className="mt-2 leading-snug text-mortar">
              {s.title}
            </p>
          ))}
          {events.length > 4 && <p className="mt-1 text-ash">and {events.length - 4} more events</p>}
          {merges.length > 0 && (
            <p className="mt-2 text-dust">
              {merges.length} pull request{merges.length > 1 ? 's' : ''} merged in {repos.slice(0, 3).join(', ')}
              {repos.length > 3 ? ` and ${repos.length - 3} more` : ''}
            </p>
          )}
          {events.length + merges.length > 0 && (
            <p className="mt-2 font-pixel text-[10px] text-ash">
              {hover >= 0 ? 'click' : 'press enter'} to open {events.length ? 'the event' : 'the project'}
            </p>
          )}
          </>
        )}
      </div>
      <div className="absolute bottom-12 right-6 z-10 hidden w-72 space-y-4 md:bottom-16 md:block">
        <label className="block">
          <span className="flex justify-between font-pixel text-[11px] text-ash">
            <span>scrub the weeks</span>
            <span className="text-mortar">{pinned >= 0 ? weeks[pinned].label : 'arrow keys work'}</span>
          </span>
          <input
            type="range"
            min={0}
            max={weeks.length - 1}
            value={pinned >= 0 ? pinned : weeks.length - 1}
            onChange={e => setPinned(Number(e.target.value))}
            onBlur={() => setPinned(-1)}
            onKeyDown={e => {
              const s = e.key === 'Enter' && pinned >= 0 ? weeks[pinned].seeds : null
              const ev = s?.find(isHappening)
              const mg = s?.find(isMerge)
              if (ev) router.push(`/events/${ev.slug}`)
              else if (mg) router.push(`/projects/${mg.repo}`)
            }}
            aria-valuetext={pinned >= 0 ? `Week of ${weeks[pinned].label}` : 'Now'}
            className="mt-2 w-full accent-flag"
          />
        </label>
        <form
          onSubmit={e => {
            e.preventDefault()
            const url = new URL(location.href)
            if (who.trim()) url.searchParams.set('who', who.trim())
            else url.searchParams.delete('who')
            history.replaceState(null, '', url)
          }}
        >
          <label className="block font-pixel text-[11px] text-ash" htmlFor="spacetime-who">
            find your gliders
          </label>
          <input
            id="spacetime-who"
            value={who}
            onChange={e => setWho(e.target.value)}
            placeholder="your GitHub username"
            autoComplete="off"
            spellCheck={false}
            className="mt-2 w-full rounded-md border border-seam bg-void/80 px-3 py-2 font-pixel text-[12px] text-mortar placeholder:text-shade focus:border-flag focus:outline-none"
          />
          {theirs && (
            <p className="mt-2 text-[12px] leading-snug text-dust" role="status">
              {theirs.count > 0 ? (
                <>
                  <span className="text-flag">{theirs.repo}</span>: {theirs.count} glider{theirs.count > 1 ? 's' : ''} from {theirs.people}{' '}
                  {theirs.people === 1 ? 'person' : 'people'} since{' '}
                  {new Date(theirs.since!).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}. They are lit.
                </>
              ) : (
                <>Nothing merged into {theirs.repo} yet.</>
              )}
            </p>
          )}
          {mine && (
            <p className="mt-2 text-[12px] leading-snug text-dust" role="status">
              {mine.count > 0 ? (
                <>
                  <span className="text-flag">{mine.login}</span> dropped {mine.count} glider{mine.count > 1 ? 's' : ''} into{' '}
                  {mine.repos.slice(0, 3).join(', ')}
                  {mine.repos.length > 3 ? ` and ${mine.repos.length - 3} more` : ''} since{' '}
                  {new Date(mine.since!).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}. They are lit.
                </>
              ) : (
                <>
                  No gliders from {mine.login} yet. Yours lands the week your first pull request is merged.{' '}
                  <Link href="/projects#issues" className="text-flag underline underline-offset-2">
                    Pick something up
                  </Link>
                </>
              )}
            </p>
          )}
        </form>
      </div>
      {dropped && (
        <p key={dropped.key} className="pointer-events-none absolute right-5 top-32 max-w-xs text-right font-pixel text-[11px] text-flag md:right-8" role="status">
          just landed: {dropped.text}
        </p>
      )}
    </div>
  )
}
