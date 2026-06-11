import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span>⚡</span>
            <span className={styles.logoText}>Shop<span className={styles.accent}>Zone</span></span>
          </div>
          <p className={styles.tagline}>Your one-stop destination for premium products at unbeatable prices.</p>
          <div className={styles.socials}>
            {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map(s => (
              <button key={s} className={styles.social} onClick={() => alert(`${s} – UI only demo`)}>{s[0]}</button>
            ))}
          </div>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.groupTitle}>Shop</h4>
          {['Electronics', 'Fashion', 'Home & Kitchen', 'Sports', 'Books', 'Beauty'].map(l => (
            <button key={l} className={styles.link} onClick={() => alert(`${l} – UI only demo`)}>{l}</button>
          ))}
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.groupTitle}>Customer Service</h4>
          {['Help Center', 'Track Order', 'Returns & Refunds', 'Payment Options', 'Contact Us', 'FAQs'].map(l => (
            <button key={l} className={styles.link} onClick={() => alert(`${l} – UI only demo`)}>{l}</button>
          ))}
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.groupTitle}>Company</h4>
          {['About Us', 'Careers', 'Press', 'Affiliates', 'Sell on ShopZone', 'Advertise'].map(l => (
            <button key={l} className={styles.link} onClick={() => alert(`${l} – UI only demo`)}>{l}</button>
          ))}
        </div>

        <div className={styles.newsletter}>
          <h4 className={styles.groupTitle}>Stay in the Loop</h4>
          <p className={styles.newsletterText}>Get exclusive deals and updates delivered to your inbox.</p>
          <div className={styles.emailRow}>
            <input type="email" placeholder="Enter your email" className={styles.emailInput} />
            <button className={styles.subscribeBtn} onClick={() => alert('Subscribed! – UI only demo')}>Subscribe</button>
          </div>
          <div className={styles.badges}>
            <span className={styles.badge}>🔒 Secure</span>
            <span className={styles.badge}>🚚 Fast Delivery</span>
            <span className={styles.badge}>↩️ Easy Returns</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} ShopZone. All rights reserved. | UI Demo – No real transactions.</p>
        <div className={styles.bottomLinks}>
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
            <button key={l} className={styles.bottomLink} onClick={() => alert(`${l} – UI only demo`)}>{l}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}
