import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

/* ---- Product Data ---- */
const orbitProducts = [
  {
    id: 1,
    name: 'Mandala Mirror Art',
    desc: 'Hand-painted mandala mirrors',
    image: '/images/mandala_mirror.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #EDD9A3 50%, #8B6A2E 100%)',
  },
  {
    id: 2,
    name: 'Resin Nameplate',
    desc: 'Personalized door nameplates',
    image: '/images/resin_nameplate.png',
    gradient: 'linear-gradient(135deg, #F5E6C8 0%, #C8A96E 50%, #EDD9A3 100%)',
  },
  {
    id: 3,
    name: 'Photo Frame',
    desc: 'Resin frames with embellishments',
    image: '/images/photo_frame.png',
    gradient: 'linear-gradient(135deg, #8B6A2E 0%, #C8A96E 50%, #F5E6C8 100%)',
  },
  {
    id: 4,
    name: 'Resin Jewellery',
    desc: 'Handmade pendants & earrings',
    image: '/images/resin_jewellery.png',
    gradient: 'linear-gradient(135deg, #EDD9A3 0%, #8B6A2E 50%, #C8A96E 100%)',
  },
  {
    id: 5,
    name: 'Crochet Flowers',
    desc: 'Lifelike handcrafted bouquets',
    image: '/images/crochet_flowers.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #F5E6C8 50%, #EDD9A3 100%)',
  },
]

const featuredProducts = [
  {
    id: 1,
    name: 'Mandala Mirror Art',
    desc: 'Hand-painted mandala mirrors with intricate dot-work detailing. Each piece is one of a kind.',
    image: '/images/mandala_mirror.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #EDD9A3 40%, #8B6A2E 100%)',
  },
  {
    id: 2,
    name: 'Resin Nameplates',
    desc: 'Personalized door nameplates in resin with gold lettering. Perfect housewarming gift.',
    image: '/images/resin_nameplate.png',
    gradient: 'linear-gradient(135deg, #F5E6C8 0%, #C8A96E 40%, #EDD9A3 100%)',
  },
  {
    id: 3,
    name: 'Crochet Flowers',
    desc: 'Lifelike handcrafted crochet flowers that never wilt. Available in custom colors.',
    image: '/images/crochet_flowers.png',
    gradient: 'linear-gradient(135deg, #8B6A2E 0%, #C8A96E 40%, #F5E6C8 100%)',
  },
  {
    id: 4,
    name: 'Photo Memory Frames',
    desc: 'Resin frames embellished with shells, florals, or pearls. Add your cherished photo.',
    image: '/images/photo_frame.png',
    gradient: 'linear-gradient(135deg, #EDD9A3 0%, #8B6A2E 40%, #C8A96E 100%)',
  },
  {
    id: 5,
    name: 'Resin Jewellery',
    desc: 'Delicate handmade pendants and earrings in resin with floral or gemstone inclusions.',
    image: '/images/resin_jewellery.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #F5E6C8 40%, #EDD9A3 100%)',
  },
]

/* ---- Orbital Showcase Component ---- */
function OrbitalShowcase() {
  const [centerProduct, setCenterProduct] = useState(orbitProducts[0])
  const [isPaused, setIsPaused] = useState(false)
  const trackRef = useRef(null)

  /* Calculate position for each orbit item */
  const getItemStyle = (index, total) => {
    const angle = (360 / total) * index
    // Elliptical orbit: wider horizontally (200px), slightly shorter vertically (180px)
    const radiusX = 200
    const radiusY = 180
    const rad = (angle * Math.PI) / 180
    const x = Math.cos(rad) * radiusX - 40  // offset by half item width
    const y = Math.sin(rad) * radiusY - 40  // offset by half item height
    return {
      transform: `translate(${x}px, ${y}px)`,
    }
  }

  const handleItemClick = (product) => {
    setCenterProduct(product)
  }

  return (
    <div
      className="orbital"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      id="orbital-showcase"
    >
      {/* Decorative ring */}
      <div className="orbital__ring" />

      {/* Center featured image */}
      <div className="orbital__center" id="orbital-center">
        {centerProduct.image ? (
          <img src={centerProduct.image} alt={centerProduct.name} className="orbital__center-image" />
        ) : (
          <div
            className="orbital__center-gradient"
            style={{ background: centerProduct.gradient }}
            key={centerProduct.id}
          >
            <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
              {centerProduct.name}
            </span>
          </div>
        )}
      </div>

      {/* Rotating track */}
      <div
        className={`orbital__track${isPaused ? ' paused' : ''}`}
        ref={trackRef}
      >
        {orbitProducts.map((product, index) => (
          <div
            key={product.id}
            className={`orbital__item${centerProduct.id === product.id ? ' active' : ''}`}
            style={getItemStyle(index, orbitProducts.length)}
            onClick={() => handleItemClick(product)}
            id={`orbital-item-${product.id}`}
          >
            <div className="orbital__item-inner">
              <div className="orbital__item-circle">
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  <div
                    className="orbital__item-gradient"
                    style={{ background: product.gradient }}
                  />
                )}
              </div>
              <span className="orbital__item-name">{product.name}</span>

              {/* Tooltip */}
              <div className="orbital__tooltip">{product.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile-only snap-scroll product strip (hidden on desktop via CSS) */}
      <div className="orbital__mobile-strip" style={{ display: 'none' }}>
        {orbitProducts.map((product) => (
          <div
            key={product.id}
            className={`orbital__mobile-card ${centerProduct.id === product.id ? 'active' : ''}`}
            onClick={() => handleItemClick(product)}
          >
            {product.image ? (
              <img src={product.image} alt={product.name} className="orbital__mobile-img" />
            ) : (
              <div className="orbital__mobile-img" style={{ background: product.gradient }} />
            )}
            <span className="orbital__mobile-name">{product.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---- Featured Product Card ---- */
function FeaturedCard({ product, index, isVisible }) {
  const isEven = index % 2 === 1

  return (
    <div
      className={`featured__card${isEven ? ' reverse' : ''} reveal${isVisible ? ' visible' : ''}`}
      style={{ transitionDelay: `${index * 150}ms` }}
      id={`featured-card-${product.id}`}
    >
      <div className="featured__card-image-wrap">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div
            className="featured__card-image-gradient"
            style={{ background: product.gradient }}
          >
            {product.name}
          </div>
        )}
      </div>
      <div className="featured__card-body">
        <h3 className="featured__card-name">{product.name}</h3>
        <p className="featured__card-desc">{product.desc}</p>
        <span className="featured__card-price">Starting ₹299</span>
        <button className="featured__card-btn">
          Customize &amp; Order
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </div>
  )
}

/* ---- Featured Products Section ---- */
function FeaturedProducts() {
  const [visibleCards, setVisibleCards] = useState(new Set())
  const cardRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index)
            setVisibleCards((prev) => new Set([...prev, idx]))
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="featured" id="featured-products">
      <div className="featured__header">
        <h2 className="featured__title">Our Bestsellers</h2>
        {/* Decorative gold underline SVG */}
        <svg className="featured__divider" viewBox="0 0 120 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 6C10 6 25 2 40 6C55 10 65 2 80 6C95 10 110 6 110 6" stroke="#C8A96E" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="60" cy="6" r="3" fill="#C8A96E" />
        </svg>
      </div>

      <div className="featured__list">
        {featuredProducts.map((product, index) => (
          <div
            key={product.id}
            ref={(el) => (cardRefs.current[index] = el)}
            data-index={index}
          >
            <FeaturedCard
              product={product}
              index={index}
              isVisible={visibleCards.has(index)}
            />
          </div>
        ))}
      </div>

      <div className="featured__view-more">
        <Link to="/products" className="featured__view-more-btn" id="view-more-btn">
          View More
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </section>
  )
}

/* ---- Home Page ---- */
function Home() {
  return (
    <div className="home-page" id="home-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero__content">
          <h1 className="hero__title">Every piece tells a story</h1>
          <p className="hero__subtitle">
            Handmade &amp; personalized decor, crafted in Pune
          </p>
          <div className="hero__ctas">
            <Link to="/products" className="btn btn-primary" id="hero-shop-now">
              Shop Now
            </Link>
            <Link to="/about" className="btn btn-outline" id="hero-view-story">
              View Our Story
            </Link>
          </div>
        </div>

        <OrbitalShowcase />
      </section>

      {/* Featured Products */}
      <FeaturedProducts />
    </div>
  )
}

export default Home
