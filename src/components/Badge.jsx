import styles from './Badge.module.css';

const SCORE_CONFIG = (score) => {
  if (score >= 7) return { color: 'green', label: score.toFixed(1) };
  if (score >= 4) return { color: 'yellow', label: score.toFixed(1) };
  return { color: 'red', label: score.toFixed(1) };
};

const RECOMMENDATION_CONFIG = {
  APPLY: 'green',
  REVIEW: 'yellow',
  SKIP: 'gray',
};

const RISK_CONFIG = {
  LOW: 'green',
  MEDIUM: 'yellow',
  HIGH: 'red',
};

export function ScoreBadge({ score }) {
  const { color, label } = SCORE_CONFIG(score);
  return (
    <span className={`${styles.badge} ${styles[color]} ${styles.score}`}>
      {label}
    </span>
  );
}

export function RecommendationBadge({ value }) {
  const color = RECOMMENDATION_CONFIG[value?.toUpperCase()] || 'gray';
  return (
    <span className={`${styles.badge} ${styles[color]}`}>
      {value || '—'}
    </span>
  );
}

export function RiskBadge({ value }) {
  const color = RISK_CONFIG[value?.toUpperCase()] || 'gray';
  return (
    <span className={`${styles.badge} ${styles[color]}`}>
      {value || '—'}
    </span>
  );
}
