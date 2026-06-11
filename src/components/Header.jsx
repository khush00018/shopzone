import { useState } from 'react';
import styles from './Header.module.css';

export default function Header({ cartCount, onCartClick, onCategorySelect, activeCategory, searchQuery, onSearchChange, categories }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const handleCategoryClick = (cat) => {
    onCategorySelect(cat);
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <span>🚚 Free delivery on orders above ₹999</span>
        <span>📞 Support: 1800-123-4567</span>
      </div>

      {/* Main Header */}
      <div className={styles.mainHeader}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>⚡</span>
          <span className={styles.logoText}>Shop<span className={styles.logoAccent}>Zone</span></span>
        </div>

        {/* Search Bar */}
        <div className={styles.searchWrapper}>
          <select className={styles.searchCategory}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search products, brands and more..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
          />
          <button className={styles.searchBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Account */}
          <div className={styles.accountWrapper}>
            <button className={styles.actionBtn} onClick={() => setAccountOpen(!accountOpen)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              <span>Account</span>
            </button>
            {accountOpen && (
              <div className={styles.dropdown}>
                <div className={styles.dropdownHeader}>Hello, Guest!</div>
                <button className={styles.dropdownBtn} onClick={() => alert('Sign In – UI only demo')}>Sign In</button>
                <button className={styles.dropdownBtn} onClick={() => alert('Sign Up – UI only demo')}>Sign Up</button>
                <hr className={styles.divider}/>
                <button className={styles.dropdownItem} onClick={() => { alert('My Orders – UI only demo'); setAccountOpen(false); }}>My Orders</button>
                <button className={styles.dropdownItem} onClick={() => { alert('Wishlist – UI only demo'); setAccountOpen(false); }}>Wishlist</button>
                <button className={styles.dropdownItem} onClick={() => { alert('My Profile – UI only demo'); setAccountOpen(false); }}>My Profile</button>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <button className={styles.actionBtn} onClick={() => alert('Wishlist – UI only demo')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>Wishlist</span>
          </button>

          {/* Cart */}
          <button className={`${styles.actionBtn} ${styles.cartBtn}`} onClick={onCartClick}>
            <div className={styles.cartIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </div>
            <span>Cart</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? styles.barOpen : styles.bar}></span>
          <span className={menuOpen ? styles.barOpen2 : styles.bar}></span>
          <span className={menuOpen ? styles.barOpen3 : styles.bar}></span>
        </button>
      </div>

      {/* Nav Bar */}
      <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
        {categories.map(cat => (
          <button
            key={cat}
            className={`${styles.navItem} ${activeCategory === cat ? styles.navActive : ''}`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
        <button className={styles.navItem} onClick={() => { alert('Today\'s Deals – UI only demo'); setMenuOpen(false); }}>Today's Deals</button>
        <button className={styles.navSpecial} onClick={() => { alert('New Arrivals – UI only demo'); setMenuOpen(false); }}>🔥 New Arrivals</button>
      </nav>
    </header>
  );
}
