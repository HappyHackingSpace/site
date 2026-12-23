'use client'

import Link from '@/i18n/link'
import { useSearchParams } from 'next/navigation'
import { useI18n, useRouter } from '@/i18n/client'
import type { Dict } from '@/i18n/dict/en'
import { intlOf } from '@/i18n/locales'
import { fmt, rich } from '@/i18n/rich'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { cells, COLS, idleFace, PALETTE, ROWS, type Face, type Pose } from '@/components/fox/sprites'
import { useLive } from '@/components/live/live'
import { growOak, type Part, type Ref } from '@/lib/oak'
import { hash, isHappening, isMerge, type Week } from '@/lib/spacetime-sim'
import { OakFlat } from './oak-flat'

const GROW_MS = 4500
// Room for leaves that sprout while the page is open.
const SPARE = 600

const BG = new THREE.Color('#0a0a0b')
const HOT = new THREE.Color('#fff4c2')
const BARK = new THREE.Color('#5a4a3a')
const BARK_OLD = new THREE.Color('#3a3029')
const ROOT = new THREE.Color('#6b5845')
// Autumn: the oldest leaves have turned brown, this year's are still bright.
const LEAF_OLD = new THREE.Color('#7a4a12')
const LEAF_MID = new THREE.Color('#c79f0c')
const LEAF_NEW = new THREE.Color('#ffd82b')
const ACORN: Record<string, THREE.Color> = {
  workshop: new THREE.Color('#c98a2c'),
  hackathon: new THREE.Color('#ffb347'),
  event: new THREE.Color('#8a5f2c')
}

function hasWebGL() {
  const c = document.createElement('canvas')
  const ctx = c.getContext('webgl2') ?? c.getContext('webgl')
  ctx?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!ctx
}

type Hover = { ref: Ref; week: number; part: Part } | null
type T = Dict['client']['oak']

const plural = (forms: { one: string; other: string }, n: number) => fmt(n === 1 ? forms.one : forms.other, { n })
type Api = { find: (key: string | null) => void; select: (week: number) => void; sprout: (repo: string, who: string) => void }


// The fox stays the flat 2D character it is everywhere else, but lives in the
// scene as a billboard: it stands on the ground, the trunk hides it when it walks
// behind, and it shares the tree's camera.
const FOX_PX = 0.4
const FOX_R = 8

function drawFox(ctx: CanvasRenderingContext2D, pose: Pose, face: Face, flip: boolean) {
  ctx.clearRect(0, 0, COLS, ROWS)
  for (const [x, y, c] of cells(pose, face)) {
    ctx.fillStyle = PALETTE[c]
    ctx.fillRect(flip ? COLS - 1 - x : x, y, 1, 1)
  }
}

const weekLabel = (at: number, lang: string) =>
  new Intl.DateTimeFormat(intlOf(lang), { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', year: 'numeric' }).format(at)

export function Oak({ weeks }: { weeks: Week[] }) {
  const mount = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const sleeping = useRef(false)
  const tip = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const [hover, setHover] = useState<Hover>(null)
  const [dropped, setDropped] = useState<{ text: string; key: string } | null>(null)
  const router = useRouter()
  const { t: { oak: t, live }, lang } = useI18n()
  const nowLabel = t.now
  const { data, now } = useLive()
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
  const lit = useRef<string | null>(null)
  const [gl] = useState(hasWebGL)
  const oak = useMemo(() => growOak(weeks), [weeks])

  useEffect(() => {
    const el = mount.current
    if (!el || !gl) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = matchMedia('(pointer: coarse)').matches
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    // Clear to nothing: the page behind is the same colour, and the winter snow falls there.
    renderer.setClearColor(BG, 0)
    el.appendChild(renderer.domElement)
    renderer.domElement.style.touchAction = 'pan-y'

    const { voxels, refs, height, reach } = oak
    const n = weeks.length
    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight('#fff3d6', '#1b1712', 1.25))
    const sun = new THREE.DirectionalLight('#fff0c8', 1.5)
    sun.position.set(40, 90, 30)
    scene.add(sun)

    const camera = new THREE.PerspectiveCamera(30, 1, 1, 3000)
    const target = new THREE.Vector3(0, height * 0.42, 0)
    let dist = 1

    const cap = voxels.length + SPARE
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.94, 0.94, 0.94), new THREE.MeshLambertMaterial(), cap)
    const weekOf = new Uint16Array(cap)
    const refOf = new Uint32Array(cap)
    const partOf: Part[] = []
    const base = new Float32Array(cap * 3)
    const firstOf: number[] = []
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    let count = 0
    const colour = (part: Part, week: number, ref: Ref, x: number, y: number, z: number) => {
      const age = week / Math.max(1, n - 1)
      // A little per-voxel grain so bark and leaves are not flat plastic.
      const grain = 0.9 + ((hash(`${x},${y},${z}`) % 100) / 100) * 0.2
      if (part === 'leaf') {
        if (week >= n) c.copy(HOT)
        else if (age < 0.6) c.copy(LEAF_OLD).lerp(LEAF_MID, age / 0.6)
        else c.copy(LEAF_MID).lerp(LEAF_NEW, (age - 0.6) / 0.4)
      } else if (part === 'acorn') c.copy(ACORN[ref.kind === 'event' ? ref.what : 'event'])
      else if (part === 'root') c.copy(ROOT)
      else c.copy(BARK_OLD).lerp(BARK, Math.min(1, y / 14))
      return c.multiplyScalar(grain)
    }
    const add = (x: number, y: number, z: number, part: Part, week: number, ref: number) => {
      if (count >= cap) return
      m.makeTranslation(x, y, z)
      mesh.setMatrixAt(count, m)
      mesh.setColorAt(count, colour(part, week, refs[ref], x, y, z))
      c.toArray(base, count * 3)
      weekOf[count] = week
      refOf[count] = ref
      partOf[count] = part
      count++
    }
    let w = -1
    for (const v of voxels) {
      while (w < v.week) firstOf[++w] = count
      add(v.x, v.y, v.z, v.part, v.week, v.ref)
    }
    while (w < n) firstOf[++w] = count
    mesh.count = still ? count : 0
    mesh.computeBoundingSphere()
    scene.add(mesh)

    const ground = new THREE.Mesh(new THREE.CircleGeometry(reach + 6, 64), new THREE.MeshBasicMaterial({ color: '#121110' }))
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.5
    scene.add(ground)

    const foxCanvas = document.createElement('canvas')
    foxCanvas.width = COLS
    foxCanvas.height = ROWS
    const foxCtx = foxCanvas.getContext('2d')!
    const foxTex = new THREE.CanvasTexture(foxCanvas)
    foxTex.magFilter = foxTex.minFilter = THREE.NearestFilter
    foxTex.colorSpace = THREE.SRGBColorSpace
    const foxMat = new THREE.SpriteMaterial({ map: foxTex, alphaTest: 0.5 })
    const fox = new THREE.Sprite(foxMat)
    fox.center.set(0.5, 0)
    fox.scale.set(COLS * FOX_PX, ROWS * FOX_PX, 1)
    scene.add(fox)
    const shadowGeo = new THREE.CircleGeometry(1, 24)
    const shadowMat = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.5, depthWrite: false })
    const shadow = new THREE.Mesh(shadowGeo, shadowMat)
    shadow.rotation.x = -Math.PI / 2
    scene.add(shadow)
    // What the fox is doing: sit for a while, wander round the trunk, now and then hop.
    const walk = { angle: 0.7, mode: 'sit' as 'sit' | 'walk', until: 0, dir: 1, hopAt: -1, frame: '', at: 0 }
    const here = new THREE.Vector3()
    const ahead = new THREE.Vector3()

    let controls: OrbitControls | null = null
    if (!coarse) {
      controls = new OrbitControls(camera, renderer.domElement)
      controls.target.copy(target)
      controls.enableZoom = false
      controls.enablePan = false
      controls.enableDamping = true
      controls.minPolarAngle = 0.5
      controls.maxPolarAngle = 1.5
      controls.autoRotate = !still
      controls.autoRotateSpeed = 0.5
    }

    const size = () => {
      const { clientWidth: W, clientHeight: H } = el
      renderer.setSize(W, H)
      camera.aspect = W / H
      // Push the oak away from the headline on wide screens: right, or left in right-to-left languages.
      if (W > 900) camera.setViewOffset(W, H, (document.documentElement.dir === 'rtl' ? 1 : -1) * W * 0.25, 0, W, H)
      // On a phone it takes the space above the headline instead.
      else camera.setViewOffset(W, H, 0, H * 0.31, W, H)
      dist = Math.max(height, reach * 1.7) * (W > 900 ? 3.1 : 6.6)
      if (!controls || !camera.position.lengthSq()) camera.position.set(dist * 0.75, height * 0.75, dist * 0.66)
      camera.updateProjectionMatrix()
    }
    size()
    camera.lookAt(target)
    const ro = new ResizeObserver(size)
    ro.observe(el)

    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    let pointer: { x: number; y: number } | null = null
    let moved = false
    let hovered = -1
    const groupOf = (i: number) => {
      const r = refs[refOf[i]]
      return r.kind === 'merge' || r.kind === 'repo' ? `repo:${r.repo.toLowerCase()}` : `ref:${refOf[i]}`
    }
    const paintAll = (pick: (i: number) => 'hot' | 'dim' | 'base') => {
      for (let i = 0; i < count; i++) {
        c.fromArray(base, i * 3)
        const p = pick(i)
        if (p === 'hot') c.lerp(HOT, 0.6)
        else if (p === 'dim') c.multiplyScalar(0.22)
        mesh.setColorAt(i, c)
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
    let finding: string | null = null
    const matches = (i: number, key: string) => {
      const r = refs[refOf[i]]
      if (key.startsWith('who:')) return r.kind === 'merge' && `who:${r.who.toLowerCase()}` === key
      return groupOf(i) === key
    }
    const repaint = () => {
      const g = hovered >= 0 && hovered < count ? groupOf(hovered) : null
      paintAll(i => (finding ? (matches(i, finding) ? 'hot' : 'dim') : g && groupOf(i) === g && refs[refOf[i]].kind !== 'time' ? 'hot' : 'base'))
    }

    const onMove = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect()
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top }
      ndc.set((pointer.x / r.width) * 2 - 1, -(pointer.y / r.height) * 2 + 1)
      moved = true
      if (tip.current) {
        tip.current.style.left = `${Math.min(pointer.x + 18, r.width - 300)}px`
        tip.current.style.top = `${Math.min(pointer.y + 18, r.height - 170)}px`
      }
    }
    const onLeave = () => {
      pointer = null
      if (hovered !== -1) {
        hovered = -1
        repaint()
        setHover(null)
      }
    }
    let downAt = { x: 0, y: 0 }
    const onDown = (e: PointerEvent) => (downAt = { x: e.clientX, y: e.clientY })
    const open = (i: number) => {
      const r = refs[refOf[i]]
      if (r.kind === 'merge' || r.kind === 'repo') router.push(`/projects/${r.repo}`)
      else if (r.kind === 'event') router.push(`/events/${r.slug}`)
      else if (r.kind === 'series') router.push('/events')
      else if (r.kind === 'year') router.push('/projects')
      else {
        const ev = weeks[weekOf[i]]?.seeds.find(isHappening)
        if (ev) router.push(`/events/${ev.slug}`)
      }
    }
    const onUp = (e: PointerEvent) => {
      // A drag rotates; only a still click opens.
      if (hovered < 0 || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 4) return
      open(hovered)
    }
    renderer.domElement.addEventListener('pointermove', onMove)
    renderer.domElement.addEventListener('pointerleave', onLeave)
    renderer.domElement.addEventListener('pointerdown', onDown)
    renderer.domElement.addEventListener('pointerup', onUp)

    let grown = still
    api.current = {
      find: key => {
        finding = key ? key.toLowerCase() : null
        repaint()
      },
      select: week => {
        if (!grown) return
        mesh.count = week >= 0 ? firstOf[week + 1] : count
        if (counter.current) counter.current.textContent = week >= 0 ? weekLabel(weeks[week].start, lang) : nowLabel
      },
      sprout: (repoName, login) => {
        const s = oak.sprout(repoName, login)
        for (const [x, y, z] of s.cells) add(x, y, z, 'leaf', n, s.ref)
        if (grown) mesh.count = count
        mesh.instanceMatrix.needsUpdate = true
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
        mesh.computeBoundingSphere()
      }
    }
    api.current.find(lit.current)

    let raf = 0
    let visible = true
    const born = performance.now()
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    let shown = -1

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      if (!grown) {
        const p = Math.min(1, Math.max(0, (t - born) / GROW_MS))
        const wk = Math.min(n - 1, Math.floor((1 - (1 - p) ** 3) * n))
        mesh.count = firstOf[wk + 1]
        if (counter.current && wk !== shown) {
          shown = wk
          counter.current.textContent = weekLabel(weeks[wk].start, lang)
        }
        if (p >= 1) {
          grown = true
          mesh.count = count
          mesh.computeBoundingSphere()
          if (counter.current) counter.current.textContent = nowLabel
        }
      }
      controls?.update()
      if (!controls && !still) {
        const a = t * 0.00006
        camera.position.set(Math.sin(a) * dist, height * 0.75, Math.cos(a) * dist)
      }
      if (!controls) camera.lookAt(target)

      if (pointer && moved && grown) {
        moved = false
        ray.setFromCamera(ndc, camera)
        const hit = ray.intersectObject(mesh, false)[0]
        const i = hit?.instanceId ?? -1
        if (i !== hovered) {
          const was = hovered >= 0 ? groupOf(hovered) : null
          hovered = i
          if ((i >= 0 ? groupOf(i) : null) !== was) repaint()
          renderer.domElement.style.cursor = i >= 0 ? 'pointer' : 'grab'
          setHover(i >= 0 ? { ref: refs[refOf[i]], week: weekOf[i], part: partOf[i] } : null)
        }
      }

      if (t > walk.until && !still && !sleeping.current) {
        const sit = walk.mode === 'walk' || Math.random() < 0.35
        walk.mode = sit ? 'sit' : 'walk'
        walk.until = t + (sit ? 2500 + Math.random() * 4000 : 2500 + Math.random() * 3500)
        if (!sit) walk.dir = Math.random() < 0.5 ? -1 : 1
        else if (Math.random() < 0.4) walk.hopAt = t
      }
      const walking = walk.mode === 'walk' && !still && !sleeping.current
      // Per millisecond, so the fox walks at one pace on 60 and 120 Hz screens alike.
      if (walking) walk.angle += walk.dir * 0.00035 * Math.min(50, t - walk.at)
      walk.at = t
      here.set(Math.sin(walk.angle) * FOX_R, -0.5, Math.cos(walk.angle) * FOX_R)
      const hop = walk.hopAt >= 0 && t - walk.hopAt < 420 ? Math.sin(((t - walk.hopAt) / 420) * Math.PI) : 0
      if (walk.hopAt >= 0 && t - walk.hopAt >= 420) walk.hopAt = -1
      fox.position.set(here.x, here.y + hop * 1.6, here.z)
      shadow.position.set(here.x, -0.48, here.z)
      shadow.scale.set(2.6 - hop, 1.1 - hop * 0.4, 1)
      // Face the way it is going on screen: the sprite looks left, so flip to go right.
      ahead.set(Math.sin(walk.angle + walk.dir * 0.05) * FOX_R, -0.5, Math.cos(walk.angle + walk.dir * 0.05) * FOX_R).project(camera)
      const flip = ahead.x > here.clone().project(camera).x
      const pose: Pose = sleeping.current ? 'sleep' : hop > 0 ? 'jump' : walking ? (Math.floor(t / 160) % 2 ? 'walkA' : 'walkB') : 'sit'
      const face: Face = pose === 'sit' ? idleFace(t, 3) : {}
      const facing = walking || hop ? flip : walk.frame.endsWith('true')
      const frame = `${pose}${face.blink}${face.look}${face.ear}${face.swish}${facing}`
      if (frame !== walk.frame) {
        walk.frame = frame
        drawFox(foxCtx, pose, face, facing)
        foxTex.needsUpdate = true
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
      ground.geometry.dispose()
      foxTex.dispose()
      foxMat.dispose()
      shadowGeo.dispose()
      shadowMat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      api.current = null
    }
  }, [weeks, oak, router, gl, nowLabel])

  // Anything merged while the page is open sprouts on its branch.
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
      api.current?.sprout(a.repo, a.who)
      setDropped({ text: fmt(t.sprouted, { who: a.who, what: live.activity[a.what], repo: a.repo }), key: a.id })
    }
  }, [data, t])

  const mine = useMemo(() => {
    const login = who.trim().toLowerCase()
    if (!login) return null
    const merges = weeks.flatMap(w => w.seeds.filter(isMerge).filter(s => s.who.toLowerCase() === login).map(s => ({ ...s, at: w.start })))
    return { login: who.trim(), count: merges.length, repos: [...new Set(merges.map(s => s.repo))], since: merges[0]?.at }
  }, [who, weeks])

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

  const door = data?.door
  const asleep = !!door && door.state === 'closed' && !door.stale
  useEffect(() => {
    sleeping.current = asleep
  }, [asleep])
  const label = (w: number) => { const wk = weeks[Math.min(w, weeks.length - 1)]; return wk && weekLabel(wk.start, lang) }
  const monthOf = (at: number) => new Date(at).toLocaleDateString(intlOf(lang), { month: 'short', year: 'numeric' })
  const month = (w: number) => monthOf(weeks[Math.min(w, weeks.length - 1)].start)
  const pinnedWeek = pinned >= 0 ? weeks[pinned] : null

  return (
    <div className="absolute inset-0">
      {gl ? <div ref={mount} className="absolute inset-0 cursor-grab active:cursor-grabbing" aria-hidden /> : <OakFlat weeks={weeks} />}
      <p className="pointer-events-none absolute end-5 top-24 font-pixel text-[11px] text-ash md:end-8" aria-hidden>
        <span ref={counter}>&nbsp;</span>
      </p>
      <div ref={tip} className={`pointer-events-none absolute z-10 w-72 rounded-md border border-seam bg-void/90 p-3 text-[13px] shadow-2xl backdrop-blur ${hover ? '' : 'hidden'}`}>
        {hover && <HoverText t={t} hover={hover} weeks={weeks} label={label} month={month} />}
      </div>
      <div className="absolute bottom-12 end-6 z-10 hidden w-72 space-y-4 md:bottom-16 md:block">
        <label className="block">
          <span className="flex flex-wrap justify-between gap-x-3 font-pixel text-[11px] text-ash">
            <span>{t.replay}</span>
            <span className="text-mortar">{pinnedWeek ? weekLabel(pinnedWeek.start, lang) : t.arrowKeys}</span>
          </span>
          <input
            type="range"
            min={0}
            max={weeks.length - 1}
            value={pinned >= 0 ? pinned : weeks.length - 1}
            onChange={e => setPinned(Number(e.target.value))}
            onBlur={() => setPinned(-1)}
            onKeyDown={e => {
              const ev = e.key === 'Enter' ? pinnedWeek?.seeds.find(isHappening) : null
              if (ev) router.push(`/events/${ev.slug}`)
            }}
            aria-valuetext={pinnedWeek ? fmt(t.weekAria, { week: weekLabel(pinnedWeek.start, lang) }) : t.nowAria}
            className="mt-2 w-full accent-flag"
          />
          {pinnedWeek && (
            <span className="mt-1 block text-[12px] leading-snug text-dust" role="status">
              {pinnedWeek.seeds.filter(isHappening)[0]?.title ?? t.noEvent} {fmt(t.merged, { n: pinnedWeek.seeds.filter(isMerge).length })}
            </span>
          )}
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
          <label className="block font-pixel text-[11px] text-ash" htmlFor="oak-who">
            {t.findLeaves}
          </label>
          <input
            id="oak-who"
            value={who}
            onChange={e => setWho(e.target.value)}
            placeholder={t.placeholder}
            autoComplete="off"
            spellCheck={false}
            className="mt-2 w-full rounded-md border border-seam bg-void/80 px-3 py-2 font-pixel text-[12px] text-mortar placeholder:text-shade focus:border-flag focus:outline-none"
          />
          {theirs && (
            <p className="mt-2 text-[12px] leading-snug text-dust" role="status">
              {theirs.count > 0 ? (
                rich(
                  t.repoLeaves,
                  { repo: () => <span className="text-flag">{theirs.repo}</span> },
                  { leaves: plural(t.count.leaves, theirs.count), people: plural(t.count.people, theirs.people), since: monthOf(theirs.since!) }
                )
              ) : (
                fmt(t.repoEmpty, { repo: theirs.repo })
              )}
            </p>
          )}
          {mine && (
            <p className="mt-2 text-[12px] leading-snug text-dust" role="status">
              {mine.count > 0 ? (
                rich(
                  t.mine,
                  { login: () => <span className="text-flag">{mine.login}</span> },
                  {
                    leaves: plural(t.count.leaves, mine.count),
                    repos:
                      mine.repos.length > 3
                        ? fmt(t.moreRepos, { repos: mine.repos.slice(0, 3).join(', '), n: mine.repos.length - 3 })
                        : mine.repos.join(', '),
                    since: monthOf(mine.since!)
                  }
                )
              ) : (
                rich(
                  t.mineEmpty,
                  {
                    a: chunk => (
                      <Link href="/projects#issues" className="text-flag underline underline-offset-2">
                        {chunk}
                      </Link>
                    )
                  },
                  { login: mine.login }
                )
              )}
            </p>
          )}
        </form>
      </div>
      {dropped && (
        <p key={dropped.key} className="pointer-events-none absolute end-5 top-32 max-w-xs text-end font-pixel text-[11px] text-flag md:end-8" role="status">
          {dropped.text}
        </p>
      )}
    </div>
  )
}

function HoverText({ t: { hover: t, count }, hover, weeks, label, month }: { t: T; hover: NonNullable<Hover>; weeks: Week[]; label: (w: number) => string; month: (w: number) => string }) {
  const { ref, week } = hover
  const head = (t: string) => <p className="font-pixel text-[11px] text-flag">{t}</p>
  const body = (t: React.ReactNode) => <p className="mt-2 leading-snug text-mortar">{t}</p>
  const foot = (t: string) => <p className="mt-2 font-pixel text-[10px] text-ash">{t}</p>
  switch (ref.kind) {
    case 'merge':
      return (
        <>
          {head(fmt(t.weekOf, { week: label(week) }))}
          {body(fmt(t.merge, { who: ref.who, repo: ref.repo }))}
          {foot(t.mergeFoot)}
        </>
      )
    case 'repo':
      return (
        <>
          {head(ref.repo)}
          {body(fmt(t.repo, { pullRequests: plural(count.pullRequests, ref.merges), people: plural(count.people, ref.people), since: month(ref.since) }))}
          {foot(t.repoFoot)}
        </>
      )
    case 'year':
      return (
        <>
          {head(String(ref.year))}
          {body(fmt(t.year, { projects: plural(count.projects, ref.projects) }))}
          {foot(t.yearFoot)}
        </>
      )
    case 'series':
      return (
        <>
          {head(ref.title)}
          {body(fmt(t.series, { count: ref.count, since: month(ref.since) }))}
          {foot(t.seriesFoot)}
        </>
      )
    case 'event':
      return (
        <>
          {head(fmt(t.weekOf, { week: label(week) }))}
          {body(ref.title)}
          {foot(fmt(t.acorn, { kind: t.acornKinds[ref.what] }))}
        </>
      )
    default: {
      const ev = weeks[week]?.seeds.filter(isHappening) ?? []
      return (
        <>
          {head(fmt(t.wood, { week: label(week) }))}
          {body(ev.length ? ev.map(e => e.title).slice(0, 3).join(', ') : t.woodEmpty)}
          {foot(fmt(t.woodFoot, { n: weeks.length }))}
        </>
      )
    }
  }
}
