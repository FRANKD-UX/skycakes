import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePageMotion(page: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = page.current
    if (!root) return
    const hero = root.querySelector<HTMLElement>('[data-hero]')
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const section of root.querySelectorAll('main section')) {
        const reveals = section.querySelectorAll('[data-reveal]')
        const nearViewport = section.getBoundingClientRect().top < window.innerHeight
        if (!reveals.length || nearViewport) continue
        gsap.from(reveals, {
          y: 18, opacity: 0, stagger: 0.055, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 87%', once: true },
          clearProps: 'transform,opacity',
        })
      }

      const box = root.querySelector('[data-box]')
      if (box) gsap.from(box, {
        y: 24, duration: 0.85, ease: 'power2.out',
        scrollTrigger: { trigger: box, start: 'top 90%', once: true },
      })

      const assortment = root.querySelector('.flavour-list')
      if (assortment) gsap.from(assortment.querySelectorAll('[data-assemble] img'), {
        y: 21, opacity: 0.55, stagger: 0.07, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: assortment, start: 'top 91%', once: true },
      })

      if (!hero) return
      gsap.to(hero.querySelector('[data-chocolate-flow]'), {
        x: 38, y: -24, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
      })
      const floating = gsap.to(hero.querySelectorAll('[data-float]'), {
        y: (index: number) => index % 2 ? 5 : -5,
        duration: 3.2, stagger: 0.16, yoyo: true, repeat: -1, ease: 'sine.inOut',
      })
      ScrollTrigger.create({
        trigger: hero, start: 'top bottom', end: 'bottom top',
        onToggle: ({ isActive }) => floating.paused(!isActive),
      })
    }, root)

    media.add('(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 900px)', () => {
      if (!hero) return
      const layers = Array.from(hero.querySelectorAll<HTMLElement>('[data-drift]'), (layer) => ({
        x: gsap.quickTo(layer, 'x', { duration: 0.7, ease: 'power3.out' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.7, ease: 'power3.out' }),
        depth: Number(layer.dataset.drift),
      }))

      function move(event: PointerEvent) {
        const rect = hero!.getBoundingClientRect()
        for (const layer of layers) {
          layer.x(((event.clientX - rect.left) / rect.width - 0.5) * layer.depth * 2)
          layer.y(((event.clientY - rect.top) / rect.height - 0.5) * layer.depth)
        }
      }
      function reset() {
        for (const layer of layers) {
          layer.x(0)
          layer.y(0)
        }
      }
      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', reset)
      return () => {
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', reset)
      }
    }, root)

    return () => media.revert()
  }, [page])
}
