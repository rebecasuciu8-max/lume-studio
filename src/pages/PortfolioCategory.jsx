import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { photos, portfolioCategories } from '../data/photos'
import PhotoCard from '../components/PhotoCard'

export default function PortfolioCategory() {
  const { categorySlug } = useParams()
  const category = portfolioCategories.find(item => item.slug === categorySlug)
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lume-favorites') || '[]') }
    catch { return [] }
  })
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const categoryPhotos = useMemo(
    () => category ? photos.filter(photo => photo.category === category.name) : [],
    [category]
  )
  const filtered = useMemo(() => categoryPhotos.filter(photo => {
    const matchesQuery = `${photo.title} ${photo.collection} ${photo.alt}`.toLowerCase().includes(query.toLowerCase())
    const matchesFavorite = !onlyFavorites || favorites.includes(photo.id)
    return matchesQuery && matchesFavorite
  }), [categoryPhotos, query, onlyFavorites, favorites])

  function toggleFavorite(id) {
    const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id]
    setFavorites(next)
    localStorage.setItem('lume-favorites', JSON.stringify(next))
  }

  if (!category) {
    return (
      <section className="page-section section-wrap">
        <div className="empty-state">
          <h2>Collection not found.</h2>
          <Link className="text-link" to="/portfolio">Back to all collections ↗</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page-section section-wrap category-gallery-page" id="top">
      <Link className="back-to-collections" to="/portfolio">← ALL COLLECTIONS</Link>
      <div className="page-intro">
        <span className="eyebrow">{category.eyebrow}</span>
        <h1>{category.name === 'Car Photography' ? <>Car <em>photography.</em></> : <>{category.name.split(' ')[0]} <em>{category.name.split(' ').slice(1).join(' ')}</em></>}</h1>
        <p>{category.description}</p>
      </div>

      {category.name === 'Car Photography' && (
        <div className="portfolio-credential">
          <span className="credential-mark">L / S</span>
          <div><span className="eyebrow">OFFICIAL PHOTOGRAPHER</span><strong>Oradea Cars Vibes</strong></div>
          <span className="credential-note">INDIVIDUAL CAR SHOOTS · CAR MEETS</span>
        </div>
      )}

      {categoryPhotos.length > 0 ? (
        <>
          <div className="portfolio-tools">
            <label className="search-box">
              <span>⌕</span>
              <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search this collection..." aria-label="Search this collection" />
            </label>
            <button className={`favorites-filter ${onlyFavorites ? 'selected' : ''}`} onClick={() => setOnlyFavorites(value => !value)}>
              ♡ Favorites ({favorites.length})
            </button>
          </div>
          {filtered.length > 0 ? (
            <div className="photo-grid original-photo-grid">
              {filtered.map(photo => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  favorite={favorites.includes(photo.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>{onlyFavorites ? 'No favorites in this collection.' : 'No photographs found.'}</h2>
              <p>Try a different search or turn off the favorites filter.</p>
              <button className="text-link" onClick={() => { setQuery(''); setOnlyFavorites(false) }}>Clear filters ↗</button>
            </div>
          )}
          <p className="results-note">SHOWING {filtered.length} OF {categoryPhotos.length} PHOTOGRAPHS</p>
        </>
      ) : (
        <div className="collection-coming-soon">
          <span className="eyebrow">A NEW STORY IS TAKING SHAPE</span>
          <h2>This gallery is<br /><em>being prepared.</em></h2>
          <p>Original photographs for this collection will be added soon. This portfolio will feature Rebeca's own work only.</p>
          <Link className="text-link" to="/contact">Ask about this photography service ↗</Link>
        </div>
      )}
      <div className="category-gallery-bottom">
        <Link className="text-link" to="/portfolio">← Back to all collections</Link>
      </div>
    </section>
  )
}
