import { useState } from 'react'

export default function ImageSlideshow({ screenshots, title }) {
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  if (!screenshots || screenshots.length === 0) return null

  const prev = () => setIndex((i) => (i - 1 + screenshots.length) % screenshots.length)
  const next = () => setIndex((i) => (i + 1) % screenshots.length)

  return (
    <>
      <div className="slideshow">
        <button
          className="slide-btn slide-btn-left"
          onClick={prev}
          aria-label="Previous image"
          disabled={screenshots.length <= 1}
        >
          ‹
        </button>

        <div className="slide-image-wrap">
          <img
            src={screenshots[index]}
            alt={`${title} screenshot ${index + 1}`}
            className="slide-image"
            onClick={() => setLightbox(true)}
            title="Click to view full size"
          />
        </div>

        <button
          className="slide-btn slide-btn-right"
          onClick={next}
          aria-label="Next image"
          disabled={screenshots.length <= 1}
        >
          ›
        </button>
      </div>

      <div className="slide-counter">
        {screenshots.map((_, i) => (
          <button
            key={i}
            className={`slide-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(false)}>
          <button className="lightbox-close" onClick={() => setLightbox(false)}>✕</button>
          <img
            src={screenshots[index]}
            alt={`${title} screenshot ${index + 1} full size`}
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
