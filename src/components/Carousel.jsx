import { useState, useEffect, useCallback, useRef } from 'react'
import './Carousel.css'

const AUTOPLAY_DELAY = 5000

function Carousel({ slides, autoplay = true }) {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)
  const stageRef = useRef(null)

  const count = slides.length

  const goTo = useCallback(
    (next) => {
      setIndex(((next % count) + count) % count)
    },
    [count],
  )

  const goNext = useCallback(() => goTo(index + 1), [goTo, index])
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index])

  // Autoplay, pauses on hover / focus / manual interaction
  useEffect(() => {
    if (!autoplay || isPaused) return undefined
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, AUTOPLAY_DELAY)
    return () => clearInterval(id)
  }, [autoplay, isPaused, count])

  // Keyboard navigation when the carousel has focus
  useEffect(() => {
    const node = stageRef.current
    if (!node) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') goNext()
      if (event.key === 'ArrowLeft') goPrev()
    }
    node.addEventListener('keydown', handleKeyDown)
    return () => node.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev])

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 40) {
      delta < 0 ? goNext() : goPrev()
    }
    touchStartX.current = null
  }

  const current = slides[index]

  return (
    <div
      className="carousel"
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photo carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="carousel-stage">
        {slides.map((slide, i) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={slide.location}
            className={
              i === index
                ? 'carousel-image is-active'
                : 'carousel-image'
            }
            aria-hidden={i !== index}
            draggable={false}
            loading="eager"
            onError={(e) => {
              e.currentTarget.style.opacity = 1
              e.currentTarget.style.background = '#2a2a33'
              e.currentTarget.alt = `Image failed to load: ${slide.location}`
            }}
          />
        ))}

        <div className="carousel-scrim" />

        <div className="carousel-caption">
          <span className="carousel-caption-index">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <p className="carousel-caption-location">{current.location}</p>
          <p className="carousel-caption-note">{current.note}</p>
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-prev"
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 5L8 12L15 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-arrow-next"
          onClick={goNext}
          aria-label="Next slide"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="carousel-rail">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={i === index ? 'carousel-tick is-active' : 'carousel-tick'}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}: ${slide.location}`}
            aria-current={i === index}
          >
            <span className="carousel-tick-number">{String(i + 1).padStart(2, '0')}</span>
            <span className="carousel-tick-bar">
              <span
                className="carousel-tick-fill"
                style={
                  i === index && !isPaused && autoplay
                    ? { animationDuration: `${AUTOPLAY_DELAY}ms` }
                    : undefined
                }
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default Carousel
