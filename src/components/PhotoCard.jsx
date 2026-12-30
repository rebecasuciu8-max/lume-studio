import { useState } from 'react'

export default function PhotoCard({ photo, favorite = false, onToggleFavorite }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <article className={`photo-card ${photo.orientation === 'landscape' ? 'photo-card-landscape' : ''} ${revealed ? 'is-revealed' : ''}`}>
      <button
        type="button"
        className="photo-trigger"
        onClick={() => setRevealed(value => !value)}
        aria-label={`${revealed ? 'Show black and white' : 'Reveal original color'}: ${photo.title}`}
        aria-pressed={revealed}
      >
        <img src={photo.image} alt={photo.alt} loading="lazy" />
      </button>
      {onToggleFavorite && (
        <button
          type="button"
          className={`favorite-btn photo-favorite ${favorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(photo.id)}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={favorite}
        >
          {favorite ? '♥' : '♡'}
        </button>
      )}
    </article>
  )
}
