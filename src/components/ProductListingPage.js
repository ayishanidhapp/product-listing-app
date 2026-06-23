'use client';

import { useState, useCallback } from 'react';
import { useProducts, useFilteredProducts } from '@/hooks/useProducts';
import Header from './Header';
import SearchBar from './SearchBar';
import ProductGrid from './ProductGrid';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorState from './ErrorState';
import Pagination from './Pagination';
import styles from './ProductListingPage.module.css';

const PER_PAGE = 8;

export default function ProductListingPage() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);

  const { paginated, filtered, categories, totalPages } = useFilteredProducts(products, {
    search,
    category,
    page,
    perPage: PER_PAGE,
  });

  const handleSearch = useCallback((val) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleCategory = useCallback((val) => {
    setCategory(val);
    setPage(1);
  }, []);

  return (
    <>
      <Header totalProducts={products.length} />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.hero}>
            <h1 className={styles.heroTitle}>Discover Products</h1>
            <p className={styles.heroSub}>Browse our full catalogue — search, filter, and explore.</p>
          </div>

          {!loading && !error && (
            <SearchBar
              search={search}
              onSearch={handleSearch}
              category={category}
              onCategory={handleCategory}
              categories={categories}
              resultCount={filtered.length}
            />
          )}

          {loading && <LoadingSkeleton count={8} />}

          {error && !loading && (
            <ErrorState message={error} />
          )}

          {!loading && !error && (
            <>
              <ProductGrid products={paginated} />
              <Pagination page={page} totalPages={totalPages} onPage={setPage} />
            </>
          )}
        </div>
      </main>
    </>
  );
}
