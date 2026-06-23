import styles from './LoadingSkeleton.module.css';

function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={`${styles.skeleton} ${styles.image}`} />
      <div className={styles.body}>
        <div className={`${styles.skeleton} ${styles.badge}`} />
        <div className={`${styles.skeleton} ${styles.titleLine}`} />
        <div className={`${styles.skeleton} ${styles.titleLineShort}`} />
        <div className={`${styles.skeleton} ${styles.descLine}`} />
        <div className={`${styles.skeleton} ${styles.descLineShort}`} />
        <div className={styles.footer}>
          <div className={`${styles.skeleton} ${styles.price}`} />
          <div className={`${styles.skeleton} ${styles.btn}`} />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ count = 8 }) {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
