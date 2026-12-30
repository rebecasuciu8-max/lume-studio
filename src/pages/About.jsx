import SectionHeading from '../components/SectionHeading'
import { Link } from 'react-router-dom'

const services = [
  ['01', 'Weddings', 'The atmosphere, the people and the moments that make your day yours.'],
  ['02', 'Baptisms', 'A thoughtful record of a meaningful family celebration.'],
  ['03', 'Birthdays & milestones', 'Joyful celebrations, from birthdays to coming-of-age events.'],
  ['04', 'Individual sessions', 'Personal portraits and creative sessions shaped around you.'],
  ['05', 'Events', 'Natural event coverage, focused on real moments and details.'],
  ['06', 'Car photography', 'Individual car shoots and car-meet coverage for automotive enthusiasts.']
]

export default function About() {
  return (
    <section className="page-section section-wrap" id="top">
      <div className="page-intro">
        <span className="eyebrow">BEHIND THE LENS</span>
        <h1>Photography with<br /><em>feeling.</em></h1>
        <p>LUMÉ STUDIO is about preserving the moments, people and details you will want to remember.</p>
      </div>

      <div className="about-story">
        <span className="eyebrow">A PERSONAL APPROACH</span>
        <h2>Not just how it looked.<br /><em>How it felt.</em></h2>
        <p>I am Szabo Rebeca, the photographer behind LUMÉ STUDIO. I approach every session with curiosity, care and an eye for the small details that make a story personal.</p>
        <p>From weddings, baptisms and birthdays to individual portraits, events and automotive photography, I want every gallery to feel genuine and connected to the people in it.</p>
        <Link className="text-link" to="/contact">Let's talk about your session ↗</Link>
      </div>

      <div className="services">
        <SectionHeading eyebrow="PHOTOGRAPHY SERVICES" title="Different moments, thoughtfully captured." />
        <div className="service-list">
          {services.map(([number, title, description]) => (
            <div className="service-item" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><span>↗</span></div>
          ))}
        </div>
      </div>

      <div className="official-about">
        <span className="eyebrow">AUTOMOTIVE PHOTOGRAPHY</span>
        <h2>Official Photographer of<br /><em>Oradea Cars Vibes.</em></h2>
        <p>Individual car sessions and car-meet coverage are available as part of the LUMÉ STUDIO portfolio.</p>
      </div>
    </section>
  )
}
