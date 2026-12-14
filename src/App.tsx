import { useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, Menu, X } from 'lucide-react'
import { art, boxPrice, business, flavours, navigation, occasions, sweetDrop, whatsappUrl } from './content'
import { usePageMotion } from './motion'
import { Portfolio } from './Portfolio'

const enquiryLinkLabel = 'Open your enquiry in WhatsApp'

export function App() {
  const page = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [occasion, setOccasion] = useState('')
  const [enquiryLink, setEnquiryLink] = useState('')
  usePageMotion(page)

  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const date = String(form.get('date') || '')
    const formattedDate = date && new Intl.DateTimeFormat('en-ZA', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
    const message = [
      'Hi Skycakes! I’d like to enquire about a custom cake.',
      `Name: ${form.get('name')}`,
      `Occasion: ${form.get('occasion')}`,
      formattedDate && `Date: ${formattedDate}`,
      `Servings: ${form.get('servings')}`,
      `Cake ideas: ${form.get('details')}`,
    ].filter(Boolean).join('\n')
    setEnquiryLink(whatsappUrl(message))
  }

  return (
    <div ref={page}>
      <a href="#main" className="skip-link">Skip to content</a>
      <header id="home">
        <div className="site-nav">
          <div className="shell nav-inner">
            <a href="#home" className="wordmark" aria-label="Skycakes home">Skycakes.</a>
            <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
            <nav id="site-links" aria-label="Main" className={menuOpen ? 'is-open' : ''} onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setMenuOpen(false)
                event.currentTarget.parentElement?.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
              }
            }}>
              {navigation.map(({ title, href }) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{title}</a>)}
              <a className="button" href="#design" onClick={() => setMenuOpen(false)}>Design your cake</a>
            </nav>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title" data-hero>
          <div className="hero-floor" aria-hidden="true" />
          <div className="hero-art" aria-hidden="true">
            <div className="exploded" data-drift="10">
              <div className="stack-layers" data-float>
                <img className="stack-pour" src={art('chocolate-pour')} width={277} height={280} alt="" />
                <img className="stack-sponge" src={art('chocolate-sponge')} width={1250} height={626} alt="" />
                <img className="stack-ganache" src={art('ganache-layer-preview')} width={259} height={64} alt="" />
                <img className="stack-sponge" src={art('chocolate-sponge')} width={1250} height={626} alt="" />
                <img className="stack-ganache" src={art('ganache-layer-preview')} width={259} height={64} alt="" />
                <img className="stack-sponge" src={art('chocolate-sponge')} width={1250} height={626} alt="" />
              </div>
            </div>
            <div className="hero-slice" data-drift="-8"><img src={art('matilda-hero')} alt="" fetchPriority="high" /></div>
            <img className="hero-ribbon" src={art('chocolate-ribbon')} alt="" data-chocolate-flow />
            <img className="hero-curls" src={art('chocolate-curls')} alt="" />
            <img className="hero-pieces" src={art('chocolate-pieces')} alt="" />
          </div>
          <div className="hero-copy">
            <p className="eyebrow">The art of sweetness</p>
            <h1 id="hero-title">Meet <em>Matilda.</em></h1>
            <span className="hero-rule" aria-hidden="true" />
            <p className="hero-intro">Rich chocolate. Generous layers.<br />Pure indulgence.</p>
            <div className="hero-actions">
              <a className="button button-peach brand-link" data-brand="whatsapp" href={whatsappUrl('Hi Skycakes! I’d like to enquire about a Matilda chocolate slice.')}>Enquire about a slice <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="hero-next" href="#variety">Explore the variety box <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="shell hero-caption"><p>Concept imagery</p></div>
        </section>

        <section className="variety" id="variety" aria-labelledby="variety-title">
          <div className="shell variety-inner">
            <div className="section-copy" data-reveal>
              <p className="eyebrow">The variety box</p>
              <h2 id="variety-title">Six slices of <em>happiness.</em></h2>
              <p>Six generous slices, each with a flavour of its own. Bring a box to the table and let everyone pick a favourite.</p>
              <p className="price"><strong>{boxPrice}</strong> <span>for six slices · subject to confirmation</span></p>
              <a className="button brand-link" data-brand="whatsapp" href={whatsappUrl('Hi Skycakes! I’d like to enquire about the six-slice variety box. Could you confirm pricing and flavours?')}>Enquire about a box <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <figure className="box-figure">
              <div className="box-stage">
                <img className="box-ribbon ribbon-back" src={art('pink-ribbon')} width={284} height={86} alt="" loading="lazy" />
                <img className="box-image" src={art('variety-box')} width={325} height={330} alt="Concept illustration of an open box of six cake slices" loading="lazy" />
                <img className="box-ribbon ribbon-front" src={art('pink-ribbon')} width={284} height={86} alt="" loading="lazy" />
              </div>
              <figcaption>Concept imagery · flavours are illustrative</figcaption>
            </figure>
          </div>
          <ul className="shell flavour-list" aria-label="Illustrative flavours">
            {flavours.map(({ title, image }) => (
              <li key={image}>
                <div className="flavour-art"><img src={art(image)} alt="" loading="lazy" /></div>
                <span>{title}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="celebration" id="celebration" aria-labelledby="celebration-title">
          <div className="shell">
            <div className="section-heading">
              <div><p className="eyebrow">Custom cakes</p><h2 id="celebration-title">The art of <em>celebration.</em></h2></div>
              <p>From the first birthday to the big milestone, dream up a cake made for the occasion.</p>
            </div>
            <ul className="occasion-list">
              {occasions.map(({ title, image, width, height, photo }) => (
                <li key={image}>
                  <a href="#design" onClick={() => { setOccasion(title); setEnquiryLink('') }}>
                    <div className={photo ? 'occasion-image occasion-photo' : 'occasion-image'}>
                      <img src={art(image)} width={width} height={height} alt="" loading="lazy" decoding="async" />
                    </div>
                    <span>{title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="caption">Floral image is concept artwork for inspiration.</p>
          </div>
        </section>

        <Portfolio />

        <section className="sweet-drop" id="sweet-drop" aria-labelledby="sweet-title">
          <div className="shell">
            <div className="section-heading" data-reveal>
              <div><p className="eyebrow">Slices, boxes & trays</p><h2 id="sweet-title">The Sweet <em>Drop.</em></h2></div>
              <p>Sample menu with concept imagery. Ask us about current flavours and availability.</p>
            </div>
            <ul className="drop-list">
              {sweetDrop.map(({ title, description, image }) => (
                <li key={title} data-reveal>
                  <div className="drop-thumbnail">
                    <img src={art(image)} alt="" loading="lazy" />
                  </div>
                  <div className="drop-description"><h3>{title}</h3><p>{description}</p></div>
                  <a className="text-link brand-link" data-brand="whatsapp" href={whatsappUrl(`Hi Skycakes! I’d like to enquire about ${title.toLowerCase()}. What’s available?`)} aria-label={`Enquire about ${title.toLowerCase()}`}>Enquire</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="design" id="design" aria-labelledby="design-title">
          <img className="design-ribbon" src={art('pink-ribbon')} alt="" loading="lazy" />
          <div className="shell design-inner">
            <div className="section-copy" data-reveal>
              <p className="eyebrow">Made for your occasion</p>
              <h2 id="design-title">Design your <em>cake.</em></h2>
              <p>Tell us what you’re celebrating, how many people you’re serving and what you’d love the cake to look like.</p>
              <p>Prepare your message here, then open WhatsApp to review and send it to Skycakes. You can attach inspiration photos there.</p>
            </div>
            <form onSubmit={prepareEnquiry} onChange={() => setEnquiryLink('')}>
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                <span>Occasion</span>
                <select name="occasion" value={occasion} onChange={(event) => setOccasion(event.target.value)} required>
                  <option value="">Select one</option>
                  {occasions.map(({ title }) => <option key={title}>{title}</option>)}
                  <option>Other</option>
                </select>
              </label>
              <label>
                <span>Event date <small>(optional)</small></span>
                <input name="date" type="date" />
              </label>
              <label>
                <span>Servings</span>
                <input name="servings" type="number" min="1" inputMode="numeric" required />
              </label>
              <label className="wide">
                <span>Tell us about your cake</span>
                <textarea name="details" rows={3} maxLength={750} placeholder="Flavours, colours, theme or finishing touches" required />
              </label>
              <button className="button wide" type="submit">Prepare your enquiry <ArrowRight size={17} aria-hidden="true" /></button>
              <div className="form-result wide" aria-live="polite">
                {enquiryLink
                  ? <a className="text-link brand-link" data-brand="whatsapp" href={enquiryLink}>{enquiryLinkLabel}</a>
                  : <span className="text-link brand-link form-result-placeholder" data-brand="whatsapp" aria-hidden="true">{enquiryLinkLabel}</span>}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="shell footer-inner">
          <div>
            <a href="#home" className="wordmark">Skycakes.</a>
            <p>Custom cakes and desserts<br />Handcrafted in {business.location}</p>
          </div>
          <nav aria-label="Footer">
            <a href="#variety">Variety box</a><a href="#celebration">Celebration cakes</a><a href="#sweet-drop">Sweet Drop</a><a href="#design">Design your cake</a>
          </nav>
          <div className="footer-contact">
            <h2>Connect with us</h2>
            <a className="brand-link" data-brand="whatsapp" href={whatsappUrl('Hi Skycakes! I’d like to make an enquiry.')}>
              <span>WhatsApp <span className="contact-number">{business.phone}</span></span>
            </a>
            <a className="brand-link" data-brand="facebook" href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="brand-link" data-brand="tiktok" href={business.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
