import styles from './Cart.module.css';

export default function Cart({ items, onClose, onRemove, onQuantityChange }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const formatPrice = (p) => '₹' + p.toLocaleString('en-IN');

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <aside className={styles.cart}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            🛒 Your Cart
            <span className={styles.count}>{items.length} items</span>
          </h2>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🛍️</div>
            <p>Your cart is empty</p>
            <button className={styles.shopBtn} onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map(item => (
                <div key={item.id} className={styles.item}>
                  <img src={item.image} alt={item.name} className={styles.itemImage} />
                  <div className={styles.itemInfo}>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemPrice}>{formatPrice(item.price)}</p>
                    <div className={styles.qtyRow}>
                      <button className={styles.qtyBtn} onClick={() => onQuantityChange(item.id, item.qty - 1)}>−</button>
                      <span className={styles.qty}>{item.qty}</span>
                      <button className={styles.qtyBtn} onClick={() => onQuantityChange(item.id, item.qty + 1)}>+</button>
                      <button className={styles.removeBtn} onClick={() => onRemove(item.id)}>🗑</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span>Subtotal ({items.reduce((s,i) => s + i.qty, 0)} items)</span>
                <span className={styles.totalAmount}>{formatPrice(total)}</span>
              </div>
              <div className={styles.savings}>
                You save: {formatPrice(items.reduce((s, i) => s + (i.originalPrice - i.price) * i.qty, 0))}
              </div>
              <button className={styles.checkoutBtn} onClick={() => alert('Checkout – UI only demo. No payment integration.')}>
                Proceed to Checkout →
              </button>
              <button className={styles.continueBtn} onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
