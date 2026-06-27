import styles from './Filters.module.css';

const RECOMMENDATIONS = ['All', 'APPLY', 'REVIEW', 'SKIP'];
const RISKS = ['All', 'LOW', 'MEDIUM', 'HIGH'];

export default function Filters({ filters, onChange, totalCount, filteredCount }) {
  function set(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className={styles.container}>
      <div className={styles.filterRow}>
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            className={styles.search}
            placeholder="Search by title or buyer…"
            value={filters.search}
            onChange={e => set('search', e.target.value)}
          />
          {filters.search && (
            <button className={styles.clearSearch} onClick={() => set('search', '')}>
              ✕
            </button>
          )}
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Recommendation</label>
          <div className={styles.pills}>
            {RECOMMENDATIONS.map(r => (
              <button
                key={r}
                className={`${styles.pill} ${filters.recommendation === r ? styles.active : ''} ${styles[`rec_${r}`]}`}
                onClick={() => set('recommendation', r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Deadline risk</label>
          <div className={styles.pills}>
            {RISKS.map(r => (
              <button
                key={r}
                className={`${styles.pill} ${filters.risk === r ? styles.active : ''} ${styles[`risk_${r}`]}`}
                onClick={() => set('risk', r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <label className={styles.label}>
            Score: {filters.scoreMin}–{filters.scoreMax}
          </label>
          <div className={styles.rangeWrap}>
            <input
              type="range"
              min="0" max="10" step="0.5"
              value={filters.scoreMin}
              onChange={e => set('scoreMin', Math.min(Number(e.target.value), filters.scoreMax))}
              className={styles.range}
            />
            <input
              type="range"
              min="0" max="10" step="0.5"
              value={filters.scoreMax}
              onChange={e => set('scoreMax', Math.max(Number(e.target.value), filters.scoreMin))}
              className={styles.range}
            />
          </div>
        </div>
      </div>

      <div className={styles.stats}>
        <span className={styles.count}>
          {filteredCount === totalCount
            ? `${totalCount} tender${totalCount !== 1 ? 's' : ''}`
            : `${filteredCount} of ${totalCount} tenders`}
        </span>
        {filteredCount !== totalCount && (
          <button
            className={styles.clearAll}
            onClick={() => onChange({ search: '', recommendation: 'All', risk: 'All', scoreMin: 0, scoreMax: 10 })}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
