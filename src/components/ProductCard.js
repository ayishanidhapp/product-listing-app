'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './ProductCard.module.css';
import { truncate, formatPrice, formatCategory, formatRating } from '@/utils/helpers';
import ProductModal from './ProductModal';

export default function ProductCard({ product }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { title, price, category, description, image, rating } = product;
  const { stars, label } = formatRating(rating.rate, rating.count);

  return (
    <>
      <article className={styles.card}>
        <div className={styles.imageWrap}>
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={styles.image}
          />
          <span className={styles.categoryBadge}>{formatCategory(category)}</span>
        </div>

        <div className={styles.body}>
          <h2 className={styles.title} title={title}>
            {truncate(title, 55)}
          </h2>

          <p className={styles.description}>{truncate(description, 90)}</p>

          <div className={styles.rating} title={label}>
            <span className={styles.stars}>{stars}</span>
            <span className={styles.ratingCount}>({rating.count})</span>
          </div>

          <div className={styles.footer}>
            <span className={styles.price}>{formatPrice(price)}</span>
            <button
              className={styles.viewBtn}
              onClick={() => setModalOpen(true)}
              aria-label={`View details for ${title}`}
            >
              View Details
            </button>
          </div>
        </div>
      </article>

      {modalOpen && (
        <ProductModal product={product} onClose={() => setModalOpen(false)} />
      )}
    </>
  );
}
