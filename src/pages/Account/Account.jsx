import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Account.css'

function Account() {
  const [activeTab, setActiveTab] = useState('orders') // orders or profile
  const [showSavedMsg, setShowSavedMsg] = useState(false)

  // Profile fields state pre-filled with placeholder data
  const [profileName, setProfileName] = useState('Aditi Sharma')
  const [profileEmail, setProfileEmail] = useState('aditi.sharma@gmail.com')
  const [profilePhone, setProfilePhone] = useState('9876543210')
  const [profileAddress, setProfileAddress] = useState('Flat 402, Building A, Blueridge Township, Hinjawadi Phase 1, Pune')

  const handleProfileSave = (e) => {
    e.preventDefault()
    setShowSavedMsg(true)
    setTimeout(() => {
      setShowSavedMsg(false)
    }, 3000)
  }

  // Get initials for avatar placeholder
  const getInitials = (nameStr) => {
    return nameStr
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2)
  }

  return (
    <div className="account-page" id="account-page">
      <div className="account__container">
        {/* User Greeting header */}
        <section className="account__header" id="account-header">
          <div className="account__avatar">{getInitials(profileName)}</div>
          <div className="account__info">
            <h1 className="account__greeting">Hello, {profileName}</h1>
            <span className="account__join-date">Member since June 2026</span>
          </div>
        </section>

        {/* Tab Buttons bar */}
        <div className="account__tabs">
          <button
            className={`account__tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
            id="tab-orders-btn"
          >
            My Orders
          </button>
          <button
            className={`account__tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
            id="tab-profile-btn"
          >
            My Profile
          </button>
        </div>

        {/* Tab Contents wrapper */}
        <section className="account__content" id="account-tab-content">
          {activeTab === 'orders' ? (
            // Orders Tab Empty state
            <div className="account__orders-empty" id="account-orders-tab">
              <svg className="account__orders-empty-icon" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <h2 className="account__orders-empty-title">No orders yet</h2>
              <p>Explore our beautiful collections and start your first custom order!</p>
              <Link to="/products" className="btn btn-primary" style={{ marginTop: '12px' }}>
                Start Shopping
              </Link>
            </div>
          ) : (
            // Profile Tab Form details edit screen
            <form className="account__form" onSubmit={handleProfileSave} id="account-profile-tab">
              {showSavedMsg && (
                <div className="account__success-banner">
                  💾 Changes saved successfully!
                </div>
              )}

              <div className="account__form-grid">
                <div className="account__form-field">
                  <label className="account__form-label" htmlFor="profile-fullname">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="profile-fullname"
                    className="account__form-input"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                  />
                </div>

                <div className="account__form-field">
                  <label className="account__form-label" htmlFor="profile-email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="profile-email"
                    className="account__form-input"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="account__form-grid">
                <div className="account__form-field">
                  <label className="account__form-label" htmlFor="profile-phone">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="profile-phone"
                    className="account__form-input"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="account__form-grid">
                <div className="account__form-field full">
                  <label className="account__form-label" htmlFor="profile-address">
                    Default Shipping Address
                  </label>
                  <textarea
                    id="profile-address"
                    rows="3"
                    className="account__form-input"
                    value={profileAddress}
                    onChange={(e) => setProfileAddress(e.target.value)}
                    style={{ resize: 'none' }}
                  />
                </div>
              </div>

              <button type="submit" className="account__save-btn" id="profile-save-btn">
                Save Changes
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}

export default Account
