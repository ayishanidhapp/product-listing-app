'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import styles from './ProductModal.module.css';
import { formatPrice, formatCategory, formatRating } from '@/utils/helpers';

export default function ProductModal({ product, onClose }) {
  const { title, price, category, description, image, rating } = product;
  const { stars, label } = formatRating(rating.rate, rating.count);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handler);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>

        <div className={styles.imageWrap}>
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, 400px"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.categoryBadge}>{formatCategory(category)}</span>
          <h2 className={styles.title}>{title}</h2>

          <div className={styles.ratingRow}>
            <span className={styles.stars} title={label}>{stars}</span>
            <span className={styles.ratingLabel}>{label}</span>
          </div>

          <p className={styles.description}>{description}</p>

          <div className={styles.footer}>
            <span className={styles.price}>{formatPrice(price)}</span>
            <button className={styles.addBtn}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
