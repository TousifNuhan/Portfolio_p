'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger)

// Fades up every [data-reveal] element inside the returned ref as it scrolls into view.
// Cleans up only its own triggers and skips animation for reduced-motion users.
export default function useReveal() {
  const scope = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const els = Array.from(scope.current.querySelectorAll('[data-reveal]'))
        gsap.set(els, { opacity: 0, y: 28 })
        ScrollTrigger.batch(els, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
            }),
        })
      })
    },
    { scope }
  )
  return scope
}