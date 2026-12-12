// Game of Life widgets and the cuneiform clock.
export const life = {
  sandbox: {
    // Names of classic Game of Life patterns, shown on the buttons.
    patterns: {
      glider: 'glider',
      gun: 'glider gun',
      rPentomino: 'r-pentomino',
      acorn: 'acorn'
    },
    notes: {
      glider: 'The hacker emblem. Five cells that walk forever.',
      gun: 'Gosper’s gun, 1970: the first pattern found that grows forever. It fires a glider every 30 generations.',
      rPentomino: 'Five cells that stay chaotic for 1,103 generations.',
      acorn: 'Seven cells that take 5,206 generations to settle.'
    },
    status: 'gen {gen} / {alive} alive',
    board: 'Game of Life board, {alive} live cells. Click cells to toggle them.',
    run: 'Run',
    pause: 'Pause',
    step: 'Step',
    clear: 'Clear',
    draw: 'Click or drag on the board to draw.'
  },
  decay: {
    generation: 'generation {n}',
    alive: '{n} cells alive',
    reseed: 'seed it again'
  },
  clock: {
    label: '{h} hours, {m} minutes, {s} seconds in base 60',
    caption:
      'The time in {city} right now, hours, minutes and seconds, written the way a Babylonian scribe wrote numbers. A zero is an empty space: their placeholder sign came later.'
  }
}
