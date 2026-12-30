import { Link } from 'react-router-dom'
import { photos, portfolioCategories } from '../data/photos'

export default function Portfolio() {
  return (
    <section className="page-section section-wrap collections-page" id="top">
      <div className="page-intro">
        <span className="eyebrow">THE LUMÉ VISUAL DIARY</span>
        <h1>Stories in <em>frames.</em></h1>
        <p>Explore each photography collection. Every category has its own gallery, thoughtfully built around real moments and original photographs.</p>
      </div>

      <div className="collection-grid">
        {portfolioCategories.map((category, index) => {
          const count = photos.filter(photo => photo.category === category.name).length
          const cover = photos.find(photo => photo.category === category.name)
          return (
            <Link
              to={`/portfolio/${category.slug}`}
              className={`collection-card ${cover ? 'collection-card-featured' : ''}`}
              key={category.slug}
            >
              <div className="collection-card-visual">
                {cover ? (
                  <img src={cover.image} alt="" loading="lazy" />
                ) : (
                  <div className="collection-placeholder" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <i>LUMÉ STUDIO</i>
                  </div>
                )}
                <span className="collection-open">OPEN COLLECTION ↗</span>
              </div>
              <div className="collection-card-info">
                <div>
                  <span className="eyebrow">{category.eyebrow}</span>
                  <h2>{category.name}</h2>
                  <p>{category.description}</p>
                </div>
                <span className="collection-count">
                  {count > 0 ? `${count} ${count === 1 ? 'photograph' : 'photographs'}` : 'GALLERY IN PREPARATION'}
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
