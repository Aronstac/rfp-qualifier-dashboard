import styles from './ErrorBanner.module.css';

export default function ErrorBanner({ message, onDismiss, onRetry }) {
  return (
    <div className={styles.banner} role="alert">
      <div className={styles.icon}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      </div>
      <span className={styles.message}>{message}</span>
      <div className={styles.actions}>
        {onRetry && (
          <button className={styles.retryBtn} onClick={onRetry}>
            Retry
          </button>
        )}
        {onDismiss && (
          <button className={styles.dismissBtn} onClick={onDismiss} aria-label="Dismiss">
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
