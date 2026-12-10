'use client'

import dynamic from 'next/dynamic'

// three.js is the heaviest thing on the site; the headline should not wait for it.
export const Spacetime = dynamic(() => import('./spacetime').then(m => m.Spacetime), { ssr: false })
