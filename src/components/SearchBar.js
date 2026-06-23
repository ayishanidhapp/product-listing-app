import styles from './SearchBar.module.css';
import { formatCategory } from '@/utils/helpers';

export default function SearchBar({ search, onSearch, category, onCategory, categories, resultCount }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="text"
            className={styles.input}
            placeholder="Search products…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Search products"
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => onSearch('')} aria-label="Clear search">
              ×
            </button>
          )}
        </div>

        <div className={styles.filterWrap}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${category === cat ? styles.active : ''}`}
              onClick={() => onCategory(cat)}
            >
              {cat === 'all' ? 'All' : formatCategory(cat)}
            </button>
          ))}
        </div>
      </div>

      {(search || category !== 'all') && (
        <p className={styles.results}>
          {resultCount === 0 ? 'No products found' : `${resultCount} product${resultCount !== 1 ? 's' : ''} found`}
        </p>
      )}
    </div>
  );
}
