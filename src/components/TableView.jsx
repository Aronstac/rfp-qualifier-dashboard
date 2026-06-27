import { useState } from 'react';
import { ScoreBadge, RecommendationBadge, RiskBadge } from './Badge.jsx';
import styles from './TableView.module.css';

const COLUMNS = [
  { key: 'title', label: 'Title', sortable: true },
  { key: 'buyer', label: 'Buyer', sortable: true },
  { key: 'score', label: 'Score', sortable: true },
  { key: 'recommendation', label: 'Recommendation', sortable: true },
  { key: 'deadline_risk', label: 'Deadline Risk', sortable: true },
  { key: 'published_date', label: 'Published', sortable: true },
];

const RISK_ORDER = { LOW: 0, MEDIUM: 1, HIGH: 2 };

function formatDate(str) {
  if (!str) return '—';
  const d = new Date(str);
  if (isNaN(d)) return str;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function TableView({ tenders, sort, onSortChange }) {
  const [expandedId, setExpandedId] = useState(null);

  function toggleRow(id) {
    setExpandedId(prev => (prev === id ? null : id));
  }

  function handleSort(key) {
    if (sort.key === key) {
      onSortChange({ key, dir: sort.dir === 'desc' ? 'asc' : 'desc' });
    } else {
      onSortChange({ key, dir: key === 'score' ? 'desc' : 'asc' });
    }
  }

  const sorted = [...tenders].sort((a, b) => {
    const { key, dir } = sort;
    let av = a[key];
    let bv = b[key];

    if (key === 'score') {
      av = parseFloat(av) || 0;
      bv = parseFloat(bv) || 0;
    } else if (key === 'deadline_risk') {
      av = RISK_ORDER[av?.toUpperCase()] ?? 99;
      bv = RISK_ORDER[bv?.toUpperCase()] ?? 99;
    } else if (key === 'published_date') {
      av = new Date(av).getTime() || 0;
      bv = new Date(bv).getTime() || 0;
    } else {
      av = (av || '').toLowerCase();
      bv = (bv || '').toLowerCase();
    }

    if (av < bv) return dir === 'asc' ? -1 : 1;
    if (av > bv) return dir === 'asc' ? 1 : -1;
    return 0;
  });

  function SortIcon({ col }) {
    if (sort.key !== col) return <span className={styles.sortNeutral}>↕</span>;
    return <span className={styles.sortActive}>{sort.dir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {COLUMNS.map(col => (
              <th
                key={col.key}
                className={`${styles.th} ${col.sortable ? styles.sortable : ''} ${sort.key === col.key ? styles.sorted : ''}`}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                {col.label}
                {col.sortable && <SortIcon col={col.key} />}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map(tender => {
            const id = tender.id || tender.title;
            const isExpanded = expandedId === id;
            return (
              <>
                <tr
                  key={id}
                  className={`${styles.row} ${isExpanded ? styles.expanded : ''}`}
                  onClick={() => toggleRow(id)}
                >
                  <td className={`${styles.td} ${styles.titleCell}`}>
                    <span className={styles.expandIcon}>{isExpanded ? '▾' : '▸'}</span>
                    <span className={styles.titleText}>{tender.title || '—'}</span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.buyer}>{tender.buyer || '—'}</span>
                  </td>
                  <td className={styles.td}>
                    <ScoreBadge score={tender.score} />
                  </td>
                  <td className={styles.td}>
                    <RecommendationBadge value={tender.recommendation} />
                  </td>
                  <td className={styles.td}>
                    <RiskBadge value={tender.deadline_risk} />
                  </td>
                  <td className={`${styles.td} ${styles.dateCell}`}>
                    {formatDate(tender.published_date)}
                  </td>
                </tr>
                {isExpanded && (
                  <tr key={`${id}-detail`} className={styles.detailRow}>
                    <td colSpan={6} className={styles.detailCell}>
                      <div className={styles.detail}>
                        {tender.summary && (
                          <div className={styles.detailSection}>
                            <div className={styles.detailLabel}>Summary</div>
                            <p className={styles.detailText}>{tender.summary}</p>
                          </div>
                        )}
                        {tender.key_requirements && (
                          <div className={styles.detailSection}>
                            <div className={styles.detailLabel}>Key Requirements</div>
                            <p className={styles.detailText}>{tender.key_requirements}</p>
                          </div>
                        )}
                        <div className={styles.detailMeta}>
                          {tender.source && (
                            <span className={styles.metaItem}>Source: {tender.source}</span>
                          )}
                          {tender.processed_at && (
                            <span className={styles.metaItem}>Processed: {formatDate(tender.processed_at)}</span>
                          )}
                          {tender.url && (
                            <a
                              href={tender.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.viewLink}
                              onClick={e => e.stopPropagation()}
                            >
                              View tender →
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
