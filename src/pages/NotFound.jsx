import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="not-found section-wrap"><span className="eyebrow">THE FRAME IS EMPTY</span><h1>4<span>0</span>4</h1><h2>This page wandered off.</h2><p>The page you're looking for doesn't exist or may have moved.</p><Link className="button button-light" to="/">Return home ↗</Link></section>
}