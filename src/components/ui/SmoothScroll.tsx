import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.15,
      smoothWheel: !prefersReducedMotion,
    })
    const updateScrollTrigger = () => ScrollTrigger.update()
    const animate = (time: number) => lenis.raf(time * 1000)

    lenis.on('scroll', updateScrollTrigger)
    gsap.ticker.add(animate)
    gsap.ticker.lagSmoothing(0)

    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set('.reveal-item', { autoAlpha: 1, y: 0 })
        return
      }

      gsap.utils.toArray<HTMLElement>('.reveal-item').forEach((item) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })

      gsap.fromTo(
        '.project-card',
        { autoAlpha: 0, filter: 'blur(8px)' },
        {
          autoAlpha: 1,
          filter: 'blur(0px)',
          duration: 0.72,
          stagger: 0.11,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.project-grid',
            start: 'top 82%',
            once: true,
          },
        },
      )
    })
    ScrollTrigger.refresh()

    return () => {
      context.revert()
      gsap.ticker.remove(animate)
      lenis.off('scroll', updateScrollTrigger)
      lenis.destroy()
    }
  }, [])

  return null
}
