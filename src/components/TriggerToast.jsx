import { useEffect, useState } from 'react';
import styles from './TriggerToast.module.css';

export default function TriggerToast({ visible, onRefresh, onClose }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [visible]);

  if (!show) return null;

  return (
    <div className={styles.toast}>
      <div className={styles.icon}>✓</div>
      <div className={styles.content}>
        <strong>Pipeline triggered</strong>
        <p>n8n is processing tenders asynchronously. Refresh in a minute to see new results.</p>
      </div>
      <div className={styles.actions}>
        <button className={styles.refreshBtn} onClick={onRefresh}>
          Refresh now
        </button>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
      </div>
    </div>
  );
}
