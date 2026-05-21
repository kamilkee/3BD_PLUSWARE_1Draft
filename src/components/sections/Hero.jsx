import { useEffect, useRef, useState } from 'react'
import { getNews } from '../../api'

const fallbackNewsItems = [
  {
    title: 'Unlocking the Secrets: The Enigma of Ancient Forests',
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Revolutionizing Medicine: The Breakthrough "Phantom Cloud" Technology in Healthcare',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Revolutionizing Renewable Energy: The Breakthrough "Phantom Solar" Technology',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Embracing Renewable Energy: The Future of Solar Power Technology',
    image: 'https://images.unsplash.com/photo-1517404215738-15263e9f9178?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Unveiling the Future of Renewable Energy: Solar-Powered "Smart Grid" Revolution',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
  },
]

export default function Hero() {
  const sliderRef = useRef(null)
  const [newsItems, setNewsItems] = useState(fallbackNewsItems)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const handleWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return

      event.preventDefault()
      slider.scrollBy({
        left: event.deltaY * 2.4,
        behavior: 'smooth',
      })
    }

    slider.addEventListener('wheel', handleWheel, { passive: false })
    return () => slider.removeEventListener('wheel', handleWheel)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    getNews({ signal: controller.signal })
      .then((response) => {
        if (Array.isArray(response.data) && response.data.length > 0) {
          setNewsItems(response.data)
        }
      })
      .catch((error) => {
        if (error.name !== 'CanceledError') {
          console.warn('Using fallback news because the backend is unavailable.', error)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <section className="hero-showcase" id="home">
      <div className="hero-showcase__media" aria-hidden="true">
        <video
          className="hero-showcase__video"
          src="/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      <div className="hero-showcase__shade" aria-hidden="true" />

      <div className="hero-showcase__hud">
        <span>Defense Tech</span>
        <span>3BD Plusware</span>
        <span>Mission Ready</span>
      </div>

      <div className="hero-showcase__news">
        <h1>News</h1>
        <div className="hero-showcase__slider" ref={sliderRef} tabIndex={0} aria-label="News carousel">
          {newsItems.map((item, index) => (
            <article
              className="hero-showcase__card"
              key={item.title}
              style={{ '--card-delay': `${0.38 + index * 0.08}s` }}
            >
              <div
                className="hero-showcase__card-image"
                style={{ backgroundImage: `url(${item.image})` }}
                aria-hidden="true"
              />
              <h2>{item.title}</h2>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
