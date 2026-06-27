import { ScoreBadge, RecommendationBadge, RiskBadge } from './Badge.jsx';
import styles from './CardView.module.css';

function formatDate(str) {
  if (!str) return '—';
  const d = new Date(str);
  if (isNaN(d)) return str;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function TenderCard({ tender }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.badges}>
          <ScoreBadge score={tender.score} />
          <RecommendationBadge value={tender.recommendation} />
          <RiskBadge value={tender.deadline_risk} />
        </div>
        <time className={styles.date}>{formatDate(tender.published_date)}</time>
      </div>

      <h2 className={styles.title}>{tender.title || 'Untitled'}</h2>

      {tender.buyer && (
        <div className={styles.buyer}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          {tender.buyer}
        </div>
      )}

      {tender.summary && (
        <p className={styles.summary}>{tender.summary}</p>
      )}

      {tender.key_requirements && (
        <div className={styles.requirements}>
          <span className={styles.reqLabel}>Requirements</span>
          <p className={styles.reqText}>{tender.key_requirements}</p>
        </div>
      )}

      {tender.url && (
        <div className={styles.footer}>
          <a
            href={tender.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.viewLink}
          >
            View tender
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7"/>
              <polyline points="7 7 17 7 17 17"/>
            </svg>
          </a>
        </div>
      )}
    </article>
  );
}

export default function CardView({ tenders, sort }) {
  const RISK_ORDER = { LOW: 0, MEDIUM: 1, HIGH: 2 };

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
    }

    if (av < bv) return dir === 'asc' ? -1 : 1;
    if (av > bv) return dir === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className={styles.grid}>
      {sorted.map(tender => (
        <TenderCard key={tender.id || tender.title} tender={tender} />
      ))}
    </div>
  );
}
