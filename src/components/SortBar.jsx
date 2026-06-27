import styles from './SortBar.module.css';

const SORT_OPTIONS = [
  { key: 'score', label: 'Score' },
  { key: 'published_date', label: 'Date' },
  { key: 'deadline_risk', label: 'Risk' },
];

export default function SortBar({ sort, onSortChange }) {
  return (
    <div className={styles.bar}>
      <span className={styles.label}>Sort by</span>
      <div className={styles.options}>
        {SORT_OPTIONS.map(opt => (
          <button
            key={opt.key}
            className={`${styles.btn} ${sort.key === opt.key ? styles.active : ''}`}
            onClick={() => {
              if (sort.key === opt.key) {
                onSortChange({ key: opt.key, dir: sort.dir === 'asc' ? 'desc' : 'asc' });
              } else {
                onSortChange({ key: opt.key, dir: opt.key === 'score' ? 'desc' : 'asc' });
              }
            }}
          >
            {opt.label}
            {sort.key === opt.key && (
              <span className={styles.arrow}>{sort.dir === 'asc' ? '↑' : '↓'}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
