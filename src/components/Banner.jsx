import { useState, useEffect } from 'react';
import styles from './Banner.module.css';

const SLIDES = [
  {
    id: 1,
    tag: 'Limited Time',
    title: 'Summer Sale',
    subtitle: 'Up to 70% Off on Electronics',
    cta: 'Shop Electronics',
    bg: 'linear-gradient(135deg, #0a0e1a 0%, #1a2a4a 60%, #0d3b6e 100%)',
    accent: '#f5a623',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&h=360&fit=crop&auto=format',
    category: 'Electronics',
  },
  {
    id: 2,
    tag: 'New Collection',
    title: 'Fashion Forward',
    subtitle: 'Trendy styles for every occasion',
    cta: 'Explore Fashion',
    bg: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b69 60%, #11001c 100%)',
    accent: '#e84585',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=360&fit=crop&auto=format',
    category: 'Fashion',
  },
  {
    id: 3,
    tag: 'Top Picks',
    title: 'Home Essentials',
    subtitle: 'Transform your space with premium picks',
    cta: 'Shop Home',
    bg: 'linear-gradient(135deg, #0a1a0a 0%, #1a3a1a 60%, #0d4a0d 100%)',
    accent: '#2ec76e',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500&h=360&fit=crop&auto=format',
    category: 'Home & Kitchen',
  },
];

export default function Banner({ onCategorySelect }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className={styles.bannerSection}>
      <div className={styles.banner} style={{ background: slide.bg }}>
        <div className={styles.content}>
          <span className={styles.tag} style={{ background: slide.accent, color: '#0a0e1a' }}>
            {slide.tag}
          </span>
          <h1 className={styles.title}>{slide.title}</h1>
          <p className={styles.subtitle}>{slide.subtitle}</p>
          <button
            className={styles.cta}
            style={{ background: slide.accent, color: '#0a0e1a' }}
            onClick={() => onCategorySelect(slide.category)}
          >
            {slide.cta} →
          </button>
        </div>
        <div className={styles.imageWrapper}>
          <img src={slide.image} alt={slide.title} className={styles.image} />
        </div>
      </div>

      {/* Dots */}
      <div className={styles.dots}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      {/* Arrows */}
      <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={() => setCurrent((current - 1 + SLIDES.length) % SLIDES.length)}>‹</button>
      <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={() => setCurrent((current + 1) % SLIDES.length)}>›</button>
    </section>
  );
}
