import { useRef, useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { art, business } from './content'
import { usePortfolioMotion } from './motion'
import { featuredPhotos, morePhotos, type PortfolioPhoto } from './portfolio-content'

function PhotoGrid({ photos, onOpen }: {
  photos: PortfolioPhoto[]
  onOpen: (photo: PortfolioPhoto, button: HTMLButtonElement) => void
}) {
  const grid = useRef<HTMLUListElement>(null)
  usePortfolioMotion(grid)

  return (
    <ul className="portfolio-grid" ref={grid}>
      {photos.map((photo) => (
        <li key={photo.image}>
          <button type="button" aria-label={`View ${photo.title}`} aria-haspopup="dialog" onClick={(event) => onOpen(photo, event.currentTarget)}>
            <img
              src={art(`portfolio/${photo.image}-440`)}
              srcSet={`${art(`portfolio/${photo.image}-440`)} 440w, ${art(`portfolio/${photo.image}`)} ${photo.width}w`}
              sizes="(max-width: 360px) calc(100vw - 40px), (max-width: 899px) 44vw, (max-width: 1490px) 29vw, 428px"
              width={photo.width} height={photo.height} alt="" loading="lazy" decoding="async"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}

export function Portfolio() {
  const [expanded, setExpanded] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const photos = expanded ? [...featuredPhotos, ...morePhotos] : featuredPhotos
  const activePhoto = activeIndex === null ? null : photos[activeIndex]

  function openPhoto(photo: PortfolioPhoto, button: HTMLButtonElement) {
    const lightbox = dialog.current
    if (!lightbox) return
    trigger.current = button
    setActiveIndex(photos.indexOf(photo))
    lightbox.classList.toggle('has-scrollbar', window.innerWidth > document.documentElement.clientWidth)
    lightbox.showModal()
  }

  function stepPhoto(direction: number) {
    setActiveIndex((index) => index === null ? null : (index + direction + photos.length) % photos.length)
  }

  function handleLightboxKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      stepPhoto(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <section className="portfolio" id="portfolio" aria-labelledby="portfolio-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From our kitchen</p>
            <h2 id="portfolio-title">Made with love. <em>Made for you.</em></h2>
          </div>
          <p>A little inspiration from our kitchen. Every celebration has a story, and every cake is made to be part of it.</p>
        </div>
        <PhotoGrid photos={featuredPhotos} onOpen={openPhoto} />
        <div className="portfolio-actions">
          <button className="button portfolio-more" type="button" aria-expanded={expanded} aria-controls="more-creations" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show fewer creations' : 'View all creations'}
          </button>
          <a className="text-link brand-link" data-brand="facebook" href={business.facebook} target="_blank" rel="noopener noreferrer">See more creations on Facebook</a>
        </div>
        <div id="more-creations" hidden={!expanded}>
          {expanded && <PhotoGrid photos={morePhotos} onOpen={openPhoto} />}
        </div>
      </div>

      <dialog className="portfolio-lightbox" ref={dialog} aria-label="Cake photograph" onKeyDown={handleLightboxKey} onClose={() => {
        setActiveIndex(null)
        trigger.current?.focus({ preventScroll: true })
      }}>
        <button className="lightbox-close" type="button" aria-label="Close photograph" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        {activePhoto && (
          <figure>
            <div className="lightbox-image">
              <img src={art(`portfolio/${activePhoto.image}`)} width={activePhoto.width} height={activePhoto.height} alt={activePhoto.alt} />
            </div>
            <figcaption aria-live="polite" aria-atomic="true">
              {activePhoto.title} <span>{(activeIndex ?? 0) + 1} / {photos.length}</span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox-controls">
          <button type="button" aria-label="Previous photograph" onClick={() => stepPhoto(-1)}><ChevronLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next photograph" onClick={() => stepPhoto(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
      </dialog>
    </section>
  )
}
