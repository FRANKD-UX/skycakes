import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioMotion(grid: RefObject<HTMLUListElement | null>) {
  useLayoutEffect(() => {
    const list = grid.current
    if (!list) return
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      const photos = [...list.children].filter((photo) => photo.getBoundingClientRect().top >= window.innerHeight)
      if (!photos.length) return
      gsap.set(photos, { opacity: .84, y: 8 })
      ScrollTrigger.batch(photos, {
        start: 'top 96%',
        once: true,
        onEnter: (visiblePhotos) => context.add(() => {
          gsap.to(visiblePhotos, { opacity: 1, y: 0, duration: .48, stagger: .065, clearProps: 'opacity,transform' })
        }),
      })
    }, list)
    ScrollTrigger.refresh(true)

    return () => {
      media.revert()
      ScrollTrigger.refresh(true)
    }
  }, [grid])
}

export function usePageMotion(page: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = page.current
    if (!root) return
    const hero = root.querySelector<HTMLElement>('[data-hero]')
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', (context) => {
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

      const variety = root.querySelector('#variety')
      const stage = variety?.querySelector('.box-stage')
      const assortment = variety?.querySelector('.flavour-list')
      if (stage && assortment) {
        gsap.timeline({
          defaults: { ease: 'power1.out' },
          scrollTrigger: {
            trigger: stage, start: 'top 90%',
            endTrigger: assortment, end: 'top 71%',
            scrub: 0.35,
          },
        })
          .from(stage.querySelector('.box-image'), { y: 12, opacity: 0.78, duration: 0.50 }, 0)
          .from(stage.querySelector('.ribbon-back'), { x: -5, y: 5, opacity: 0.50, duration: 0.46 }, 0.08)
          .from(stage.querySelector('.ribbon-front'), { x: 5, y: 5, opacity: 0.55, duration: 0.46 }, 0.15)
          .from(assortment.querySelectorAll('.flavour-art'), { y: 9, opacity: 0.74, duration: 0.34, stagger: 0.045 }, 0.58)
      }

      const gallery = root.querySelector('#celebration')
      if (gallery) {
        gsap.from(gallery.querySelector('.section-heading'), {
          y: 10, opacity: 0.78, duration: 0.55, ease: 'power2.out',
          scrollTrigger: { trigger: gallery, start: 'top 90%', once: true },
          clearProps: 'opacity,transform',
        })

        const tiles = gallery.querySelectorAll('.occasion-list li')
        gsap.set(tiles, { y: 12, opacity: 0.8 })
        ScrollTrigger.batch(tiles, {
          start: 'top 93%',
          once: true,
          onEnter: (visibleTiles) => {
            context.add(() => {
              gsap.to(visibleTiles, {
                y: 0, opacity: 1, duration: 0.55, stagger: 0.055, ease: 'power2.out',
                clearProps: 'opacity,transform',
              })
            })
          },
        })
      }

      if (!hero) return
      gsap.to(hero.querySelector('[data-chocolate-flow]'), {
        x: 38, y: -24, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
      })
      const floating = gsap.to(hero.querySelector('[data-float]'), {
        y: -8, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut',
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
