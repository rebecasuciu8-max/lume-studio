import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import PhotoCard from '../components/PhotoCard'
import { photos } from '../data/photos'

const services = [
  { number: '01', title: 'Weddings', subtitle: 'A day worth remembering', text: 'The big moments, the quiet glances and all the little details in between.' },
  { number: '02', title: 'Baptisms', subtitle: 'Family, gathered together', text: 'Meaningful photographs of a special day shared with the people closest to you.' },
  { number: '03', title: 'Birthdays & milestones', subtitle: 'Celebrate your chapter', text: 'From birthdays and coming-of-age celebrations to joyful gatherings.' },
  { number: '04', title: 'Individual sessions', subtitle: 'Your story, your way', text: 'Personal portraits and relaxed sessions shaped around your own style.' },
  { number: '05', title: 'Sky Events', subtitle: 'Stories written in the sky', text: 'Moonlit skies, star trails and atmospheric night-sky photography.' },
  { number: '06', title: 'Car photography', subtitle: 'For the love of the drive', text: 'Individual car shoots and car-meet coverage for automotive enthusiasts.' }
]

// Uses only photographs supplied by Rebeca, arranged into vertical moving strips.
function HeroPhotoDrift() {
  const columns = [0, 1, 2, 3].map(column =>
    photos.filter((_, index) => index % 4 === column)
  )

  return (
    <div className="hero-photo-wall" aria-hidden="true">
      {columns.map((column, index) => (
        <div className={`hero-photo-column hero-photo-column-${index + 1}`} key={index}>
          <div className="hero-photo-track">
            {[...column, ...column].map((photo, photoIndex) => (
              <div className="hero-photo-frame" key={`${photo.id}-${photoIndex}`}>
                <img src={photo.image} alt="" draggable="false" />
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="hero-photo-shade" />
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero hero-general" id="top">
        <HeroPhotoDrift />
        <div className="hero-content">
          <span className="eyebrow">LUMÉ STUDIO · PHOTOGRAPHY</span>
          <h1>Life, captured<br /><em>beautifully.</em></h1>
          <p>Thoughtful photography for the people, milestones and moments that matter.</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/portfolio">Explore the portfolio <span>↗</span></Link>
            <Link className="hero-secondary-link" to="/contact">Plan your session</Link>
          </div>
        </div>
        <div className="hero-side-note">WEDDINGS · PORTRAITS · EVENTS · AUTOMOTIVE</div>
        <div className="hero-bottom"><span>BASED IN ORADEA, ROMANIA</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro section-wrap">
        <span className="eyebrow">A PERSONAL APPROACH TO PHOTOGRAPHY</span>
        <div className="intro-grid">
          <h2>Every moment<br />has its own <em>story.</em></h2>
          <div>
            <p className="lead">I believe photographs should bring you back to how a moment felt — not only how it looked.</p>
            <p>From weddings and family celebrations to individual portraits and automotive photography, LUMÉ STUDIO is here to capture your story with care, creativity and attention to detail.</p>
            <Link className="text-link" to="/about">Get to know the studio ↗</Link>
          </div>
        </div>
      </section>

      <section className="services-preview section-wrap">
        <div className="section-row">
          <SectionHeading eyebrow="WHAT I PHOTOGRAPH" title="Different stories. One point of view." />
          <Link className="text-link" to="/portfolio">Explore categories ↗</Link>
        </div>
        <div className="service-cards">
          {services.map(service => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number} / 06</span>
              <div>
                <h3>{service.title}</h3>
                <span className="service-subtitle">{service.subtitle}</span>
                <p>{service.text}</p>
              </div>
              <Link to="/portfolio" aria-label={`Explore ${service.title}`} className="service-arrow">↗</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="automotive-feature section-wrap">
        <div className="automotive-copy">
          <span className="eyebrow">A SPECIAL PART OF THE PORTFOLIO</span>
          <h2>Automotive<br /><em>photography.</em></h2>
          <p>Individual car sessions and coverage at car meets — capturing the details, atmosphere and passion behind every build.</p>
          <p className="official-credit">Official Photographer of <strong>Oradea Cars Vibes</strong></p>
          <Link className="text-link" to="/portfolio/car-photography">Discover car photography ↗</Link>
        </div>
        <div className="automotive-preview automotive-preview-original">
          {photos.filter(photo => photo.category === 'Car Photography').slice(0, 3).map(photo => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      </section>

      <section className="cta-section section-wrap">
        <span className="eyebrow">LET'S CREATE SOMETHING TO KEEP</span>
        <h2>Your moment.<br /><em>Beautifully remembered.</em></h2>
        <Link className="button button-outline" to="/contact">Get in touch ↗</Link>
      </section>
    </>
  )
}
