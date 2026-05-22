import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

/* Shared easing curves */
export const easeSmooth  = [0.22, 1, 0.36, 1] as const   // cubic-bezier for Framer Motion
export const easeSnappy  = 'power3.out'                    // GSAP ease for reveals
export const easeElastic = 'elastic.out(1, 0.5)'           // GSAP for bouncy entrances
