import ActiveFilters from '../components/shared/ActiveFilters';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { getAcademicPosts } from '../api/academic';
import AcademicFilters from '../components/academic/AcademicFilters';
import AcademicPostCard from '../components/academic/AcademicPostCard';
import styles from './AcademicListPage.module.css';

function AcademicListPage() {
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
    program: searchParams.get('program') || '',
    courseCode: searchParams.get('courseCode') || '',
  };

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getAcademicPosts(query, controller.signal)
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
      <div className={styles['academic-list__intro']}>
        <p className={styles['academic-list__eyebrow']}>Explore experiences</p>
        <h1>Academic Experiences</h1>
        <p>
          Find student perspectives on study tips, course planning, group projects, and academic
          resources.
        </p>
        <Link
          className={styles['academic-list__create']}
          to={user ? '/academic/new' : '/login?next=/academic/new'}
        >
          Share an experience
        </Link>
      </div>
      <AcademicFilters values={values} onApply={applyFilters} onClear={() => setSearchParams({})} />

      <section className={styles['academic-list__results']} aria-labelledby="results-heading"> // I like the way the filtering is laid out in the header, very clear and intuitive
        <div className={styles['academic-list__results-heading']}>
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
          <p className={styles['academic-list__message']} role="status">
            Loading posts...
          </p>
        )}
        {!loading && error && (
          <p
            className={
              styles['academic-list__message'] + ' ' + styles['academic-list__message--error']
            }
            role="alert"
          >
            {error}
          </p>
        )}
        {!loading && !error && result?.posts.length === 0 && (
          <p className={styles['academic-list__message']}>
            No posts match these filters. Remove one filter or try a shorter keyword.
          </p>
        )}
        {!loading && !error && result?.posts.length > 0 && (
          <>
            <div className={styles['academic-list__cards']}>
              {result.posts.map((post) => (
                <AcademicPostCard key={post.id} post={post} returnQuery={query} />
              ))}
            </div>
            {pageCount > 1 && (
              <nav className={styles['academic-list__pagination']} aria-label="Results pages">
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

AcademicListPage.propTypes = {};

export default AcademicListPage;
