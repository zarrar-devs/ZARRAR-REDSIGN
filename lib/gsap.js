/* GSAP + ScrollTrigger ek jagah register — baaki files yahin se import karein. Lenis se sync scroll.js mein hota hai. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }
