import { useState } from 'react';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, onAddToCart }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const formatPrice = (p) => '₹' + p.toLocaleString('en-IN');

  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < Math.floor(product.rating)) return '★';
    if (i < product.rating) return '½';
    return '☆';
  });

  return (
    <div className={styles.card}>
      {/* Badge */}
      <span className={styles.badge}>{product.badge}</span>

      {/* Wishlist */}
      <button
        className={`${styles.wishlist} ${wishlisted ? styles.wishlisted : ''}`}
        onClick={() => setWishlisted(!wishlisted)}
        title="Add to Wishlist"
      >
        {wishlisted ? '♥' : '♡'}
      </button>

      {/* Image */}
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
        <div className={styles.overlay}>
          <button className={styles.quickView} onClick={() => alert(`Quick View: ${product.name}\n\n${product.description}\n\nPrice: ${formatPrice(product.price)}`)}>
            Quick View
          </button>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>

        {/* Rating */}
        <div className={styles.rating}>
          <span className={styles.stars}>{stars.join('')}</span>
          <span className={styles.ratingNum}>{product.rating}</span>
          <span className={styles.reviews}>({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
          {discount > 0 && <span className={styles.discount}>{discount}% off</span>}
        </div>

        <button
          className={`${styles.addBtn} ${added ? styles.addBtnSuccess : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Added to Cart' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}
