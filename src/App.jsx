import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Products from './pages/Products/Products'
import About from './pages/About/About'
import Account from './pages/Account/Account'
import Cart from './pages/Cart/Cart'
import BackToTop from './components/BackToTop/BackToTop'

function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(false)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    // Show top-level loading bar and trigger route transition fade
    setLoading(true)
    setFade(false)

    // Set page titles and metadata
    let title = 'HM Decor — Handmade with Love'
    let metaDesc = 'HM Decor is a handmade home decor and gifting brand based in Pune, creating customized mirrors, resin nameplates, crochet, jewelry, and more.'

    switch (location.pathname) {
      case '/':
        title = 'HM Decor | Handmade Home Decor & Gifting'
        metaDesc = 'Handmade & personalized home decor and gifts, crafted with love in Pune. Explore mandala mirrors, resin art, crochet flowers, and jewelry.'
        break
      case '/products':
        title = 'Our Collection | HM Decor'
        metaDesc = 'Browse our hand-crafted, fully customizable collection. Mirrors, resin nameplates, botanical photo memory frames, and jewelry.'
        break
      case '/about':
        title = 'Our Story | HM Decor'
        metaDesc = 'Learn more about the passion, craft, and mission behind HM Decor. Handcrafting unique home decor and personalized gifts in Pune.'
        break
      case '/account':
        title = 'My Account | HM Decor'
        metaDesc = 'Manage your profile, view orders, and customize your experience with HM Decor.'
        break
      case '/cart':
        title = 'Your Cart | HM Decor'
        metaDesc = 'Review your selection, customize your items, and place your order securely with HM Decor.'
        break
      default:
        break
    }

    document.title = title
    const metaDescriptionTag = document.querySelector('meta[name="description"]')
    if (metaDescriptionTag) {
      metaDescriptionTag.setAttribute('content', metaDesc)
    }

    const timer1 = setTimeout(() => {
      setLoading(false)
    }, 400)

    const timer2 = setTimeout(() => {
      setFade(true)
    }, 50)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [location])

  return (
    <>
      {/* Top Page Loading Bar */}
      <div className={`page-loading-bar ${loading ? 'loading' : ''}`} />

      <Navbar />

      <main className={`page route-transition ${fade ? 'fade-in' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}

export default App
