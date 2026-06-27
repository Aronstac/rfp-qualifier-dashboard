import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import Filters from './components/Filters.jsx';
import SortBar from './components/SortBar.jsx';
import TableView from './components/TableView.jsx';
import CardView from './components/CardView.jsx';
import EmptyState from './components/EmptyState.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import TriggerToast from './components/TriggerToast.jsx';
import { fetchTenders } from './services/sheetsApi.js';
import { triggerPipeline } from './services/webhook.js';
import styles from './App.module.css';

const DEFAULT_FILTERS = {
  search: '',
  recommendation: 'All',
  risk: 'All',
  scoreMin: 0,
  scoreMax: 10,
};

const DEFAULT_SORT = { key: 'score', dir: 'desc' };

export default function App() {
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [triggering, setTriggering] = useState(false);
  const [triggerSuccess, setTriggerSuccess] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [triggerError, setTriggerError] = useState(null);

  const [view, setView] = useState('table');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState(DEFAULT_SORT);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTenders();
      setTenders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleTrigger() {
    setTriggering(true);
    setTriggerError(null);
    try {
      await triggerPipeline();
      setTriggerSuccess(true);
      setShowToast(true);
      setTimeout(() => setTriggerSuccess(false), 4000);
    } catch (err) {
      setTriggerError(err.message);
    } finally {
      setTriggering(false);
    }
  }

  function handleRefreshFromToast() {
    setShowToast(false);
    load();
  }

  const filtered = tenders.filter(t => {
    if (filters.recommendation !== 'All' && t.recommendation?.toUpperCase() !== filters.recommendation) return false;
    if (filters.risk !== 'All' && t.deadline_risk?.toUpperCase() !== filters.risk) return false;
    const score = parseFloat(t.score) || 0;
    if (score < filters.scoreMin || score > filters.scoreMax) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const inTitle = t.title?.toLowerCase().includes(q);
      const inBuyer = t.buyer?.toLowerCase().includes(q);
      if (!inTitle && !inBuyer) return false;
    }
    return true;
  });

  const isFiltered =
    filters.search !== '' ||
    filters.recommendation !== 'All' ||
    filters.risk !== 'All' ||
    filters.scoreMin !== 0 ||
    filters.scoreMax !== 10;

  return (
    <div className={styles.layout}>
      <Header
        onTrigger={handleTrigger}
        onRefresh={load}
        triggering={triggering}
        triggerSuccess={triggerSuccess}
        loading={loading}
        view={view}
        onViewChange={setView}
      />

      {triggerError && (
        <ErrorBanner
          message={`Pipeline trigger failed: ${triggerError}`}
          onDismiss={() => setTriggerError(null)}
          onRetry={handleTrigger}
        />
      )}

      {error && (
        <ErrorBanner
          message={`Failed to load tenders: ${error}`}
          onDismiss={() => setError(null)}
          onRetry={load}
        />
      )}

      {!error && (
        <>
          <Filters
            filters={filters}
            onChange={setFilters}
            totalCount={tenders.length}
            filteredCount={filtered.length}
          />

          <SortBar sort={sort} onSortChange={setSort} />

          <main className={styles.main}>
            {loading ? (
              <div className={styles.loadingWrap}>
                <div className={styles.spinner} />
                <span>Loading tenders…</span>
              </div>
            ) : tenders.length === 0 ? (
              <EmptyState
                filtered={false}
                onTrigger={handleTrigger}
              />
            ) : filtered.length === 0 ? (
              <EmptyState
                filtered={true}
                onClearFilters={() => setFilters(DEFAULT_FILTERS)}
              />
            ) : view === 'table' ? (
              <TableView tenders={filtered} sort={sort} onSortChange={setSort} />
            ) : (
              <CardView tenders={filtered} sort={sort} />
            )}
          </main>
        </>
      )}

      <TriggerToast
        visible={showToast}
        onRefresh={handleRefreshFromToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
