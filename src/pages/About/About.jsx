import './About.css'

function About() {
  return (
    <div className="about-page" id="about-page">
      {/* Hero Header */}
      <section className="about-hero" id="about-hero-section">
        <h1 className="about-hero__title">About HM Decor</h1>
      </section>

      {/* Story Section */}
      <section className="about-story" id="about-story-section">
        <div className="about-story__inner">
          <div className="about-story__img-wrap">
            <span style={{ padding: '20px', textAlign: 'center' }}>
              Handcrafting Stories in Pune
            </span>
          </div>
          <div className="about-story__content">
            <p className="about-story__text">
              HM Decor was born from a love of handcraft. Started by one passionate creator in Pune, every piece that leaves our studio is made with care, intention, and a little bit of magic.
            </p>
            <p className="about-story__text">
              From hand-painted mandala mirrors to personalized resin nameplates — we believe your home deserves something truly yours.
            </p>
            <p className="about-story__sig">— HM Decor</p>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="about-values" id="about-values-section">
        <div className="about-values__grid">
          {/* Card 1 */}
          <div className="about-values__card">
            <div className="about-values__icon">
              {/* Hands icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" style={{ width: '40px', height: '40px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 2.25h3.9m-3.9 0a1.122 1.122 0 0 0-1.122 1.122v2.244c0 .62.502 1.122 1.122 1.122h3.9c.62 0 1.122-.502 1.122-1.122V3.372C15.072 2.752 14.57 2.25 13.95 2.25M10.05 2.25c-.244 0-.48.098-.655.273L5.275 6.643a1.125 1.125 0 0 0-.325.795v11.312a1.125 1.125 0 0 0 1.125 1.125h11.85a1.125 1.125 0 0 0 1.125-1.125V7.438c0-.298-.119-.585-.325-.795l-4.12-4.12a.933.933 0 0 0-.655-.273" />
              </svg>
            </div>
            <h3 className="about-values__title">100% Handmade</h3>
            <p className="about-values__desc">
              Every detail is meticulously hand-drawn, cast, or stitched. No massive factories, just pure artisanal focus.
            </p>
          </div>

          {/* Card 2 */}
          <div className="about-values__card">
            <div className="about-values__icon">
              {/* Pencil icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" style={{ width: '40px', height: '40px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
              </svg>
            </div>
            <h3 className="about-values__title">Fully Customizable</h3>
            <p className="about-values__desc">
              Change colors, request special sizes, add custom family names, or request details to fit your design aesthetic.
            </p>
          </div>

          {/* Card 3 */}
          <div className="about-values__card">
            <div className="about-values__icon">
              {/* Truck icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" style={{ width: '40px', height: '40px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125a1.125 1.125 0 001.125-1.125V9.75M3.75 16.5h15m-15-9H5.25A2.25 2.25 0 017.5 9.75V16.5m12.5-9h-.625a2.25 2.25 0 00-2.25 2.25V16.5" />
              </svg>
            </div>
            <h3 className="about-values__title">Ships Across India</h3>
            <p className="about-values__desc">
              We package our delicate creations securely and ship them to your doorstep, anywhere in India.
            </p>
          </div>
        </div>
      </section>

      {/* Instagram Follow */}
      <section className="about-instagram" id="about-instagram-section">
        <div className="about-instagram__inner">
          <h2 className="about-instagram__title">Follow us on Instagram</h2>
          <p>Get a sneak peek behind the scenes, new launch designs, and studio life!</p>
          <a
            href="https://www.instagram.com/hmdecor_._/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            id="instagram-btn"
          >
            Follow @hmdecor_._
          </a>
        </div>
      </section>

      {/* Get in Touch / Contact */}
      <section className="about-contact" id="about-contact-section">
        <div className="about-contact__card">
          <h2 className="about-contact__title">Get in touch</h2>
          <div className="about-contact__details">
            <div className="about-contact__item">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Blueridge Township, Hinjawadi Phase 1, Pune, MH, India</span>
            </div>
            <div className="about-contact__item">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>hello@hmdecor.in</span>
            </div>
          </div>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ width: 'fit-content', margin: '0 auto' }}
            id="whatsapp-chat-btn"
          >
            Chat with us
          </a>
        </div>
      </section>
    </div>
  )
}

export default About
