import { hash, smoothstep } from '@/components/snow'

// The seasonal footers are fields of dots on the same 9px grid as the snow.
// Every cell has a brightness; a dot is drawn where that beats the cell's own
// threshold, small or big. Each part of a scene can slide at its own pace.
export const DOT = 9

export const unit = (v: number) => Math.max(0, Math.min(1, v))
/** Darkens the faint end of a tone so reflections and far shapes stay quiet. */
export const soften = (v: number) => (v < 0.5 ? v * v * 1.15 : 0.86 * v)

/** Smooth noise along a line. */
export const wave = (x: number, seed: number) => {
  const i = Math.floor(x)
  const k = x - i
  const s = k * k * (3 - 2 * k)
  return hash(i, 11, seed) * (1 - s) + hash(i + 1, 11, seed) * s
}

/** Smooth noise over a plane. */
export const cloud = (x: number, y: number, seed: number) => {
  const i = Math.floor(x)
  const j = Math.floor(y)
  const u = x - i
  const v = y - j
  const s = u * u * (3 - 2 * u)
  const t = v * v * (3 - 2 * v)
  return (hash(i, j, seed) * (1 - s) + hash(i + 1, j, seed) * s) * (1 - t) + (hash(i, j + 1, seed) * (1 - s) + hash(i + 1, j + 1, seed) * s) * t
}

/** A slope `below` cells under its crest: bright where it faces the light, fading with depth. */
export function slope(height: (wx: number) => number, wx: number, below: number, light: number, seed: number, reach: number) {
  const at = wx + (cloud(wx / 7, below / 4, seed) - 0.5) * below * 1.5
  return (0.17 + 0.72 * smoothstep(-0.3, 0.3, ((height(at - 1) - height(at + 1)) / 2) * light) + 0.2 * Math.exp(-(1.3 * Math.max(0, below)))) * Math.exp(-((Math.max(0, below) / reach) ** 1.8))
}

export type Grid = { w: number; h: number; x0: number; y0: number; cols: number; rows: number }

/** The grid of dots that fits a box, centred, with a spare column for what slides in. */
export function gridOf(w: number, h: number): Grid {
  const x0 = (w % DOT) / 2
  const y0 = (h % DOT) / 2
  return { w, h, x0, y0, cols: Math.floor((w - x0) / DOT) + 2, rows: Math.floor((h - y0) / DOT) + 1 }
}

/** A sheet to draw shapes on, cell by cell, the brightest mark winning. */
export function sheet(cols: number, rows: number) {
  const ink = new Float32Array(cols * rows)
  const near = new Float32Array(cols * rows)
  const wide = new Float32Array(cols * rows)
  const FALL = [0.8, 0.8, 0.5, 0.2]
  return {
    ink,
    near,
    put(x: number, y: number, tone: number) {
      const col = Math.round(x)
      const row = Math.round(y)
      if (col >= 0 && col < cols && row >= 0 && row < rows && tone > ink[row * cols + col]) ink[row * cols + col] = tone
    },
    /** Works out how close every cell is to a mark, so what lies behind can clear a space around it. */
    spread() {
      for (let row = 0; row < rows; row++)
        for (let col = 0; col < cols; col++) {
          if (ink[row * cols + col] < 0.1) continue
          for (let d = -3; d <= 3; d++) if (col + d >= 0 && col + d < cols) wide[row * cols + col + d] = Math.max(wide[row * cols + col + d], FALL[Math.abs(d)])
        }
      for (let row = 0; row < rows; row++)
        for (let col = 0; col < cols; col++) {
          const v = wide[row * cols + col]
          if (!v) continue
          for (let d = -3; d <= 3; d++) if (row + d >= 0 && row + d < rows) near[(row + d) * cols + col] = Math.max(near[(row + d) * cols + col], v * FALL[Math.abs(d)])
        }
    }
  }
}

export type Box = { left: number; top: number; w: number; h: number }

/** How much the dots give way around a box on the canvas, so the fox has room. */
export function roomFor(box: Box, grid: Grid, t: number) {
  return (col: number, row: number) => {
    if (!box.w) return 1
    const dx = grid.x0 + DOT * col - box.left
    const dy = grid.y0 + DOT * row - box.top
    const away = ((2 * Math.hypot((dx - box.w / 2) / box.w, (dy - box.h / 2) / box.h) - 0.82) * Math.min(box.w, box.h)) / 2 / DOT
    return smoothstep(0.6, 2.2, away + (cloud(col / 3.2 + 0.15 * t, row / 3.2, 193) - 0.5) * smoothstep(0.6, 1.6, away))
  }
}

/** How far the layer a cell belongs to has slid, in cells, and how near it is (0 is nearest). */
export type Slide = { ran: number; depth: number }

/**
 * Draws a field of dots. `tone` gives each cell's brightness and sets `slide`
 * for it. Dots from layers sliding at different paces can land on top of each
 * other; the nearer one wins. Only rows above `reveal` px are drawn. The dots
 * sit back, at `alpha`, so the fox is the brightest thing in the scene.
 */
export function paint(ctx: CanvasRenderingContext2D, grid: Grid, tone: (col: number, row: number) => number, slide: Slide, reveal: number, alpha = 0.7) {
  ctx.beginPath()
  for (let row = 0, y = grid.y0; row < grid.rows && y < reveal; row++, y += DOT) {
    let at = -9
    let size = 0
    let front = 0
    const flush = () => {
      if (!size) return
      ctx.moveTo(grid.x0 + (at + size) * DOT, y)
      ctx.arc(grid.x0 + DOT * at, y, DOT * size, 0, Math.PI * 2)
    }
    for (let col = 0; col < grid.cols; col++) {
      const value = tone(col, row)
      if (value < 0.035) continue
      const whole = Math.floor(slide.ran)
      const grain = hash(col + whole, row, 24301)
      if (value < 0.05 + 0.15 * grain) continue
      const x = col - (slide.ran - whole)
      if (x - at > 0.72) flush()
      else if (slide.depth >= front) continue
      at = x
      size = value > 0.47 + 0.1 * grain ? 0.267 : 0.15
      front = slide.depth
    }
    flush()
  }
  ctx.globalAlpha = alpha
  ctx.fill()
  ctx.globalAlpha = 1
}

/**
 * Runs a scene on a canvas that fills `el`: sizes it, calls `frame` about
 * thirty times a second while it is on screen, and once, at time 0, for a
 * reader who asked for less motion. Returns the function that stops it.
 */
/** Dispatch this on a scene's element to have it redrawn when it is standing still (reduced motion). */
export const REDRAW = 'scene:redraw'

export function runScene(el: HTMLElement, cv: HTMLCanvasElement, still: boolean, frame: (ctx: CanvasRenderingContext2D, grid: Grid, t: number, dt: number) => void) {
  const ctx = cv.getContext('2d')
  if (!ctx) return () => {}
  let grid = gridOf(0, 0)
  const fit = () => {
    if (!el.clientWidth) return
    const dpr = Math.min(2, devicePixelRatio || 1)
    cv.width = Math.round(el.clientWidth * dpr)
    cv.height = Math.round(el.clientHeight * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    grid = gridOf(el.clientWidth, el.clientHeight)
    if (still) frame(ctx, grid, 0, 0)
  }
  fit()
  const ro = new ResizeObserver(fit)
  ro.observe(el)
  let raf = 0
  let last = 0
  const loop = (time: number) => {
    raf = requestAnimationFrame(loop)
    if (time - last < 30 || !grid.w) return
    const dt = last ? Math.min(0.1, (time - last) / 1000) : 0
    last = time
    frame(ctx, grid, time / 1000, dt)
  }
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf)
    last = 0
    if (e.isIntersecting && !still) raf = requestAnimationFrame(loop)
    else if (e.isIntersecting && grid.w) frame(ctx, grid, 0, 0)
  })
  io.observe(el)
  // With no loop running, the scene has to be told when what it shows has changed.
  const redraw = () => {
    if (still && grid.w) frame(ctx, grid, 0, 0)
  }
  el.addEventListener(REDRAW, redraw)
  return () => {
    ro.disconnect()
    io.disconnect()
    cancelAnimationFrame(raf)
    el.removeEventListener(REDRAW, redraw)
  }
}
