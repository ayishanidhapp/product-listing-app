import styles from './Header.module.css';

export default function Header({ totalProducts }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>⬡</span>
          <span className={styles.name}>ShopVault</span>
        </div>
        {totalProducts > 0 && (
          <span className={styles.badge}>{totalProducts} products</span>
        )}
      </div>
    </header>
  );
}
