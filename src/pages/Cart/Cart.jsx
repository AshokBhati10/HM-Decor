import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import './Cart.css'

function Cart() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart()

  // Checkout flow step state: false = cart review, true = order form
  const [checkoutStep, setCheckoutStep] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Address Details Form states
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [pin, setPin] = useState('')
  const [notes, setNotes] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')

  // Validation errors
  const [errors, setErrors] = useState({})

  // Pricing calculations
  const shippingCost = cartTotal >= 500 ? 0 : 60
  const grandTotal = cartTotal + shippingCost

  const handleValidation = () => {
    let tempErrors = {}
    let isValid = true

    if (!name.trim()) {
      tempErrors.name = 'Full Name is required'
      isValid = false
    }
    if (!phone.trim()) {
      tempErrors.phone = 'Phone Number is required'
      isValid = false
    } else if (!/^\d{10}$/.test(phone)) {
      tempErrors.phone = 'Phone Number must be exactly 10 digits'
      isValid = false
    }
    if (!email.trim()) {
      tempErrors.email = 'Email Address is required'
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Email Address is invalid'
      isValid = false
    }
    if (!address.trim()) {
      tempErrors.address = 'Delivery Address is required'
      isValid = false
    }
    if (!city.trim()) {
      tempErrors.city = 'City is required'
      isValid = false
    }
    if (!state.trim()) {
      tempErrors.state = 'State is required'
      isValid = false
    }
    if (!pin.trim()) {
      tempErrors.pin = 'PIN Code is required'
      isValid = false
    } else if (!/^\d{6}$/.test(pin)) {
      tempErrors.pin = 'PIN Code must be exactly 6 digits'
      isValid = false
    }

    setErrors(tempErrors)
    return isValid
  }

  const handleOrderSubmit = (e) => {
    e.preventDefault()
    if (handleValidation()) {
      setShowSuccess(true)
    }
  }

  const handleSuccessClose = () => {
    setShowSuccess(false)
    setCheckoutStep(false)
    clearCart()
  }

  return (
    <div className="cart-page" id="cart-page">
      <div className="cart__header">
        <h1 className="cart__title">Your Cart</h1>
      </div>

      {items.length === 0 ? (
        <div className="cart__empty" id="cart-empty-state">
          <svg className="cart__empty-icon" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          <h2 className="cart__empty-title">Your cart is empty</h2>
          <p className="cart__empty-text">
            Add handmade gifts, nameplates, and customizable decor pieces to start your order!
          </p>
          <Link to="/products" className="btn btn-primary">
            Start Shopping →
          </Link>
        </div>
      ) : (
        <div className="cart__container">
          {/* Left Area: Items & Form */}
          <div className="cart__left">
            {!checkoutStep ? (
              // STEP 1: Items List Review
              <div className="cart__list" id="cart-items-list">
                {items.map((item, idx) => (
                  <div key={idx} className="cart__item" id={`cart-item-${idx}`}>
                    <div className="cart__item-thumb">
                      {item.image ? (
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div className="cart__item-gradient" style={{ background: item.gradient }} />
                      )}
                    </div>
                    <div className="cart__item-details">
                      <h3 className="cart__item-name">{item.name}</h3>
                      <div className="cart__item-customs">
                        Size: {item.size} | Accent: {item.color}
                        {item.personalization && ` | Note: "${item.personalization}"`}
                      </div>
                    </div>
                    <div className="cart__item-right">
                      <div className="cart__item-qty">
                        <button
                          className="cart__item-qty-btn"
                          onClick={() => updateQuantity(idx, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="cart__item-qty-val">{item.quantity}</span>
                        <button
                          className="cart__item-qty-btn"
                          onClick={() => updateQuantity(idx, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <span className="cart__item-price">₹{item.priceNum * item.quantity}</span>
                      <button
                        className="cart__item-remove"
                        onClick={() => removeFromCart(idx)}
                        aria-label="Remove item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" style={{ width: '18px', height: '18px' }}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // STEP 2: Checkout Address details form
              <form className="checkout-form animate-fade-in" onSubmit={handleOrderSubmit} id="checkout-order-form">
                <h2 className="checkout-form__title">Delivery &amp; Order Details</h2>

                <div className="checkout-form__grid full">
                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-name">
                      Full Name <span>*</span>
                    </label>
                    <input
                      type="text"
                      id="billing-name"
                      className={`checkout-form__input ${errors.name ? 'error' : ''}`}
                      placeholder="e.g. Aditi Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && <span className="checkout-form__error-msg">{errors.name}</span>}
                  </div>
                </div>

                <div className="checkout-form__grid">
                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-phone">
                      Phone Number (10 digits) <span>*</span>
                    </label>
                    <input
                      type="tel"
                      id="billing-phone"
                      className={`checkout-form__input ${errors.phone ? 'error' : ''}`}
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    {errors.phone && <span className="checkout-form__error-msg">{errors.phone}</span>}
                  </div>

                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-email">
                      Email Address <span>*</span>
                    </label>
                    <input
                      type="email"
                      id="billing-email"
                      className={`checkout-form__input ${errors.email ? 'error' : ''}`}
                      placeholder="e.g. aditi@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && <span className="checkout-form__error-msg">{errors.email}</span>}
                  </div>
                </div>

                <div className="checkout-form__grid full">
                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-address">
                      Delivery Address <span>*</span>
                    </label>
                    <textarea
                      id="billing-address"
                      rows="3"
                      className={`checkout-form__input ${errors.address ? 'error' : ''}`}
                      placeholder="Street address, building, apartment, area..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      style={{ resize: 'none' }}
                    />
                    {errors.address && <span className="checkout-form__error-msg">{errors.address}</span>}
                  </div>
                </div>

                <div className="checkout-form__grid three-col">
                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-city">
                      City <span>*</span>
                    </label>
                    <input
                      type="text"
                      id="billing-city"
                      className={`checkout-form__input ${errors.city ? 'error' : ''}`}
                      placeholder="e.g. Pune"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                    {errors.city && <span className="checkout-form__error-msg">{errors.city}</span>}
                  </div>

                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-state">
                      State <span>*</span>
                    </label>
                    <input
                      type="text"
                      id="billing-state"
                      className={`checkout-form__input ${errors.state ? 'error' : ''}`}
                      placeholder="e.g. Maharashtra"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    />
                    {errors.state && <span className="checkout-form__error-msg">{errors.state}</span>}
                  </div>

                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-pin">
                      PIN Code (6 digits) <span>*</span>
                    </label>
                    <input
                      type="text"
                      id="billing-pin"
                      className={`checkout-form__input ${errors.pin ? 'error' : ''}`}
                      placeholder="e.g. 411057"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                    />
                    {errors.pin && <span className="checkout-form__error-msg">{errors.pin}</span>}
                  </div>
                </div>

                <div className="checkout-form__grid full">
                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="billing-notes">
                      Special instructions / Customization notes (Optional)
                    </label>
                    <textarea
                      id="billing-notes"
                      rows="2"
                      className="checkout-form__input"
                      placeholder="Any specific design requests or delivery requests..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      style={{ resize: 'none' }}
                    />
                  </div>
                </div>

                <div className="checkout-form__grid">
                  <div className="checkout-form__field">
                    <label className="checkout-form__label" htmlFor="preferred-date">
                      Preferred Delivery Date (Optional)
                    </label>
                    <input
                      type="date"
                      id="preferred-date"
                      className="checkout-form__input"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" style={{ display: 'none' }} id="submit-hidden-btn" />
              </form>
            )}
          </div>

          {/* Right Area: Sidebar order summary */}
          <div className="cart__summary" id="cart-order-summary">
            <h2 className="cart__summary-title">Order Summary</h2>
            <div className="cart__summary-row">
              <span>Items Total ({items.length})</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="cart__summary-row">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span>
            </div>
            <div className="cart__summary-row total">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>

            {!checkoutStep ? (
              <button
                className="cart__checkout-btn"
                onClick={() => setCheckoutStep(true)}
                id="cart-proceed-btn"
              >
                Proceed to Order
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  className="cart__checkout-btn"
                  onClick={() => document.getElementById('submit-hidden-btn').click()}
                  id="cart-place-order-btn"
                >
                  Place Order
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => setCheckoutStep(false)}
                  style={{ width: '100%', borderRadius: 'var(--radius-full)' }}
                >
                  Back to Review
                </button>
              </div>
            )}

            {shippingCost > 0 && (
              <p className="cart__shipping-notice">
                💡 Add <b>₹{500 - cartTotal}</b> more to get free shipping!
              </p>
            )}
          </div>
        </div>
      )}

      {/* Success Confirmation Overlay */}
      <div className={`success-overlay ${showSuccess ? 'open' : ''}`} id="success-confirmation-overlay">
        <div className="success-card">
          <div className="checkmark-circle">
            <div className="background" />
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52" style={{ width: '80px', height: '80px' }}>
              <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
              <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>

          <h2 className="success-title">Order Placed! 🎉</h2>
          <p className="success-desc">
            Thank you <b>{name}</b>! We've received your order and will confirm via WhatsApp shortly.
          </p>

          <div className="success-summary">
            <h3 className="success-summary-title">Summary of Details</h3>
            <div className="success-summary-item">
              <span>Delivery Name</span>
              <span>{name}</span>
            </div>
            <div className="success-summary-item">
              <span>Phone Contact</span>
              <span>{phone}</span>
            </div>
            <div className="success-summary-item">
              <span>Total Price</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          <Link to="/products" className="btn btn-primary" onClick={handleSuccessClose} id="success-continue-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
