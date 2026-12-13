import ActiveFilters from '../components/shared/ActiveFilters';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { getCampusPosts } from '../api/campus';
import CampusFilters from '../components/campus/CampusFilters';
import CampusPostCard from '../components/campus/CampusPostCard';
import styles from './CampusListPage.module.css';

function CampusListPage() {
  const heading = useRef(null);
  const pending = useRef(false);
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.toString();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const values = {
    keyword: searchParams.get('keyword') || '',
    topic: searchParams.get('topic') || '',
    neighborhood: searchParams.get('neighborhood') || '',
    budgetLevel: searchParams.get('budgetLevel') || '',
  };

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getCampusPosts(query, controller.signal)
      .then((data) => setResult(data))
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [query]);

  useEffect(() => {
    if (!loading && !error && result && pending.current) {
      pending.current = false;
      heading.current.focus({ preventScroll: true });
      heading.current.scrollIntoView({ block: 'start' });
    }
  }, [loading, result, error]);
  function applyFilters(filters) {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value.trim()) next.set(key, value.trim());
    }
    if (next.toString() !== query) pending.current = true;
    else heading.current.focus();
    setSearchParams(next);
  }

  function changePage(page) {
    const next = new URLSearchParams(searchParams);
    if (page === 1) next.delete('page');
    else next.set('page', String(page));
    if (next.toString() !== query) pending.current = true;
    else heading.current.focus();
    setSearchParams(next);
  }

  const pageCount = result ? Math.max(1, Math.ceil(result.total / result.pageSize)) : 1;

  return (
    <div className="page-shell">
      <div className={styles['campus-list__intro']}>
        <p className={styles['campus-list__eyebrow']}>Explore experiences</p>
        <h1>Campus Life</h1>
        <p>Find student perspectives on housing, commuting, food, and local activities.</p>
        <Link
          className={styles['campus-list__create']}
          to={user ? '/campus/new' : '/login?next=/campus/new'}
        >
          Share an experience
        </Link>
      </div>
      <CampusFilters values={values} onApply={applyFilters} onClear={() => setSearchParams({})} />

      <section className={styles['campus-list__results']} aria-labelledby="results-heading">
        <div className={styles['campus-list__results-heading']}>
          <h2 ref={heading} tabIndex={-1} id="results-heading">
            Experiences
          </h2>
          {!loading && !error && result && (
            <p aria-live="polite">
              {result.total} {result.total === 1 ? 'post' : 'posts'} found
            </p>
          )}
        </div>
        <ActiveFilters
          values={values}
          onRemove={(key) => applyFilters({ ...values, [key]: '' })}
          onClear={() => applyFilters({})}
        />
        {loading && (
          <p className={styles['campus-list__message']} role="status">
            Loading posts...
          </p>
        )}
        {!loading && error && (
          <p
            className={styles['campus-list__message'] + ' ' + styles['campus-list__message--error']}
            role="alert"
          >
            {error}
          </p>
        )}
        {!loading && !error && result?.posts.length === 0 && (
          <p className={styles['campus-list__message']}>
            No posts match these filters. Remove one filter or try a shorter keyword.
          </p>
        )}
        {!loading && !error && result?.posts.length > 0 && (
          <>
            <div className={styles['campus-list__cards']}>
              {result.posts.map((post) => (
                <CampusPostCard key={post.id} post={post} returnQuery={query} />
              ))}
            </div>
            {pageCount > 1 && (
              <nav className={styles['campus-list__pagination']} aria-label="Results pages">
                <button
                  type="button"
                  disabled={result.page <= 1}
                  onClick={() => changePage(result.page - 1)}
                >
                  Previous
                </button>
                <span>
                  Page {result.page} of {pageCount}
                </span>
                <button
                  type="button"
                  disabled={result.page >= pageCount}
                  onClick={() => changePage(result.page + 1)}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}

CampusListPage.propTypes = {};

export default CampusListPage;
