import DeleteExperience from '../components/shared/DeleteExperience';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { deleteCampusPost, getCampusPost } from '../api/campus';
import { useAuth } from '../auth/AuthContext';
import styles from './CampusDetailPage.module.css';

function CampusDetailPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const backUrl = '/campus' + (searchParams.toString() ? '?' + searchParams.toString() : '');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getCampusPost(id, controller.signal)
      .then((data) => setPost(data))
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  const updated = post?.updatedAt ? new Date(post.updatedAt).toLocaleDateString() : 'Unknown';

  return (
    <div className={styles['campus-detail'] + ' ' + 'page-shell'}>
      <Link className={styles['campus-detail__back']} to={backUrl}>
        ← Back to Campus Life
      </Link>
      {loading && (
        <p className={styles['campus-detail__message']} role="status">
          Loading post...
        </p>
      )}
      {!loading && error && (
        <div
          className={
            styles['campus-detail__message'] + ' ' + styles['campus-detail__message--error']
          }
          role="alert"
        >
          <h1>Experience unavailable</h1>
          {error}
        </div>
      )}
      {!loading && !error && post && (
        <article className={styles['campus-detail__article']}>
          <div className={styles['campus-detail__tags']}>
            <span>{post.topic}</span>
            {post.isSynthetic && (
              <span className={styles['campus-detail__demo']}>Synthetic demo post</span>
            )}
          </div>
          <h1>{post.title}</h1>
          <p className={styles['campus-detail__summary']}>
            {post.neighborhood} <span aria-hidden="true">·</span> {post.budgetLevel} budget
          </p>
          <dl className={styles['campus-detail__facts']}>
            <div>
              <dt>Location</dt>
              <dd>{post.location}</dd>
            </div>
            <div>
              <dt>Author</dt>
              <dd>{post.author}</dd>
            </div>
            <div>
              <dt>Last updated</dt>
              <dd>{updated}</dd>
            </div>
          </dl>
          <section>
            <h2>Experience</h2>
            <p>{post.body}</p>
          </section>
          <section>
            <h2>Tips</h2>
            <p>{post.tips}</p>
          </section>
          {user && user.id === post.authorId && (
            <div className={styles['campus-detail__actions']}>
              <Link to={'/campus/' + id + '/edit' + (searchParams.size ? '?' + searchParams : '')}>
                Edit experience
              </Link>
              <DeleteExperience
                title={post.title}
                onConfirm={async () => {
                  await deleteCampusPost(id);
                  navigate(backUrl, { replace: true });
                }}
              />
            </div>
          )}
        </article>
      )}
    </div>
  );
}

CampusDetailPage.propTypes = {};

export default CampusDetailPage;
