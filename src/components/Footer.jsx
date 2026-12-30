import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand photographer-brand footer-brand">
            <img src={`${import.meta.env.BASE_URL}images/rebeca-signature-white.png`} alt="Szabo Rebeca Photography" />
          </Link>
          <span className="footer-studio-name">LUMÉ STUDIO</span>
          <p>Photography with feeling.<br />Stories made to stay.</p>
        </div>
        <div className="footer-links"><Link to="/portfolio">Portfolio</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-contact">
          <span className="eyebrow">SZABO REBECA</span>
          <a href="tel:0773324312">0773324312</a>
          <a href="mailto:rebecasuciu8@gmail.com">rebecasuciu8@gmail.com</a>
          <a href="https://www.instagram.com/rebecaszabo.ph/" target="_blank" rel="noreferrer">@rebecaszabo.ph ↗</a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} LUMÉ STUDIO</span><span>Made with intention.</span></div>
    </footer>
  )
}
