import { useState, useMemo } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { PRODUCTS, CATEGORIES } from './data/products';
import styles from './App.module.css';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Add to cart
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Remove from cart
  const handleRemove = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  // Update quantity
  const handleQtyChange = (id, qty) => {
    if (qty <= 0) {
      handleRemove(id);
      return;
    }
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  // Filter + search + sort
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;

    if (activeCategory !== 'All') {
      list = list.filter(p => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating': return [...list].sort((a, b) => b.rating - a.rating);
      case 'reviews': return [...list].sort((a, b) => b.reviews - a.reviews);
      default: return list;
    }
  }, [activeCategory, searchQuery, sortBy]);

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className={styles.app}>
      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onCategorySelect={setActiveCategory}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={CATEGORIES}
      />

      <main>
        <Banner onCategorySelect={(cat) => { setActiveCategory(cat); window.scrollTo({ top: 400, behavior: 'smooth' }); }} />

        {/* Category Pills */}
        <section className={styles.categorySection}>
          <div className={styles.categoryScroll}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`${styles.pill} ${activeCategory === cat ? styles.pillActive : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className={styles.productsSection}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>
                {activeCategory === 'All' ? 'Featured Products' : activeCategory}
              </h2>
              <p className={styles.sectionSubtitle}>
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                {searchQuery && ` for "${searchQuery}"`}
              </p>
            </div>
            <div className={styles.sortRow}>
              <label className={styles.sortLabel}>Sort by:</label>
              <select className={styles.sortSelect} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="default">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your search or category filter</p>
              <button className={styles.resetBtn} onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>
                Show All Products
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* Features Strip */}
        <section className={styles.features}>
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹999' },
            { icon: '↩️', title: 'Easy Returns', desc: '30-day hassle-free returns' },
            { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions' },
            { icon: '⭐', title: 'Top Quality', desc: 'Genuine products only' },
          ].map(f => (
            <div key={f.title} className={styles.feature}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <div>
                <h4 className={styles.featureTitle}>{f.title}</h4>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer />

      {cartOpen && (
        <Cart
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={handleRemove}
          onQuantityChange={handleQtyChange}
        />
      )}
    </div>
  );
}
