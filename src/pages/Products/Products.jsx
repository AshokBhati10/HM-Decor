import { useState, useEffect, useRef } from 'react'
import products, { categories } from '../../data/products'
import { useCart } from '../../context/CartContext'
import './Products.css'

function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { addToCart } = useCart()

  // Customization Form states for side drawer
  const [personalization, setPersonalization] = useState('')
  const [selectedColor, setSelectedColor] = useState('Gold')
  const [selectedSize, setSelectedSize] = useState('Standard')

  const drawerRef = useRef(null)

  // Simulated data load delay of 500ms
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [activeCategory])

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase())

  const openDrawer = (product) => {
    setSelectedProduct(product)
    setPersonalization('')
    setSelectedColor('Gold')
    setSelectedSize('Standard')
    setDrawerOpen(true)
  }

  const closeDrawer = () => {
    setDrawerOpen(false)
  }

  // Close drawer on outer click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (drawerOpen && drawerRef.current && !drawerRef.current.contains(e.target) && !e.target.closest('.products__card-link') && !e.target.closest('.products__card-img-wrap')) {
        closeDrawer()
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [drawerOpen])

  const handleAddToCart = () => {
    if (!selectedProduct) return
    addToCart(selectedProduct, {
      personalization,
      color: selectedColor,
      size: selectedSize
    })
    closeDrawer()
  }

  return (
    <div className="products-page" id="products-page">
      <div className="products__header">
        <h1 className="products__title">Our Collection</h1>
        <svg className="products__divider" viewBox="0 0 120 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 6C10 6 25 2 40 6C55 10 65 2 80 6C95 10 110 6 110 6" stroke="#C8A96E" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="60" cy="6" r="3" fill="#C8A96E" />
        </svg>
      </div>

      {/* Sticky Filters bar */}
      <div className="products__filter-bar">
        <div className="products__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`products__filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="products__grid">
        {loading ? (
          // Render 6 skeleton cards
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="products__skeleton">
              <div className="skeleton-img" />
              <div className="skeleton-text title" />
              <div className="skeleton-text desc" />
              <div className="skeleton-text desc" style={{ width: '60%' }} />
              <div className="skeleton-text price" />
            </div>
          ))
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((prod) => (
            <div key={prod.id} className="products__card" id={`product-card-${prod.id}`}>
              <div className="products__card-img-wrap" onClick={() => openDrawer(prod)}>
                {prod.image ? (
                  <img src={prod.image} alt={prod.name} />
                ) : (
                  <div className="products__card-gradient" style={{ background: prod.gradient }} />
                )}
                {prod.customizable && <span className="products__badge">Customizable</span>}
              </div>
              <div className="products__card-body">
                <h3 className="products__card-name">{prod.name}</h3>
                <p className="products__card-desc">{prod.shortDesc}</p>
                <div className="products__card-footer">
                  <span className="products__card-price">Starting from {prod.price}</span>
                  <button className="products__card-link" onClick={() => openDrawer(prod)}>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="products__empty">
            <h3>No Products Found</h3>
            <p>We're crafting new items for this category soon! Check back later.</p>
          </div>
        )}
      </div>

      {/* Slide-in Details Drawer Overlay */}
      <div className={`drawer-overlay ${drawerOpen ? 'open' : ''}`} />

      {/* Side Drawer */}
      <div className={`drawer ${drawerOpen ? 'open' : ''}`} ref={drawerRef} id="product-details-drawer">
        {selectedProduct && (
          <>
            <button className="drawer__close" onClick={closeDrawer} aria-label="Close details">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" style={{ width: '18px', height: '18px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="drawer__content">
              <div className="drawer__img-wrap">
                {selectedProduct.image ? (
                  <img src={selectedProduct.image} alt={selectedProduct.name} />
                ) : (
                  <div className="drawer__img-gradient" style={{ background: selectedProduct.gradient }} />
                )}
              </div>

              <div className="drawer__body">
                <h2 className="drawer__name">{selectedProduct.name}</h2>
                <div className="drawer__price">Starting from {selectedProduct.price}</div>
                <p className="drawer__desc">{selectedProduct.description}</p>

                <div className="drawer__note">
                  ✨ All pieces are handmade to order. Please allow 5–7 days for creation.
                </div>

                {/* Customization Options */}
                <div className="drawer__custom-section">
                  <div className="drawer__field">
                    <label className="drawer__label" htmlFor="personalization-text">
                      Personalization text (Optional)
                    </label>
                    <input
                      type="text"
                      id="personalization-text"
                      className="drawer__input"
                      placeholder="Enter initials, names, or short quote..."
                      value={personalization}
                      onChange={(e) => setPersonalization(e.target.value)}
                    />
                  </div>

                  <div className="drawer__field">
                    <span className="drawer__label">Primary Accent Color</span>
                    <div className="drawer__swatches">
                      {[
                        { name: 'Gold', hex: '#C8A96E' },
                        { name: 'Rose Gold', hex: '#EDD9A3' },
                        { name: 'Warm Amber', hex: '#8B6A2E' }
                      ].map((col) => (
                        <button
                          key={col.name}
                          className={`drawer__swatch ${selectedColor === col.name ? 'active' : ''}`}
                          style={{ backgroundColor: col.hex }}
                          title={col.name}
                          onClick={() => setSelectedColor(col.name)}
                          aria-label={`Select accent color ${col.name}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="drawer__field">
                    <label className="drawer__label" htmlFor="product-size">
                      Select Size
                    </label>
                    <select
                      id="product-size"
                      className="drawer__input"
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                    >
                      <option value="Small">Small (Compact &amp; Elegant)</option>
                      <option value="Standard">Standard (Most Popular)</option>
                      <option value="Large">Large (Statement Size)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="drawer__action">
                <button className="drawer__add-btn" onClick={handleAddToCart} id="drawer-add-to-cart">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                  </svg>
                  Add to Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Products
