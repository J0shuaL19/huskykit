import DeleteExperience from '../components/shared/DeleteExperience';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { deleteAcademicPost, getAcademicPost } from '../api/academic';
import { useAuth } from '../auth/AuthContext';
import { topicLabel } from '../academicOptions';
import styles from './AcademicDetailPage.module.css';

function AcademicDetailPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const backUrl = '/academic' + (searchParams.toString() ? '?' + searchParams.toString() : '');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getAcademicPost(id, controller.signal)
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
    <div className={styles['academic-detail'] + ' ' + 'page-shell'}>
      <Link className={styles['academic-detail__back']} to={backUrl}>
        ← Back to Academic Experiences
      </Link>
      {loading && (
        <p className={styles['academic-detail__message']} role="status">
          Loading post...
        </p>
      )}
      {!loading && error && (
        <div
          className={
            styles['academic-detail__message'] + ' ' + styles['academic-detail__message--error']
          }
          role="alert"
        >
          <h1>Experience unavailable</h1>
          {error}
        </div>
      )}
      {!loading && !error && post && (
        <article className={styles['academic-detail__article']}>
          <div className={styles['academic-detail__tags']}>
            <span>{topicLabel(post.topic)}</span>
            {post.isSynthetic && (
              <span className={styles['academic-detail__demo']}>Synthetic demo post</span>
            )}
          </div>
          <h1>{post.title}</h1>
          <p className={styles['academic-detail__summary']}>
            {post.program} <span aria-hidden="true">·</span> {post.courseCode || 'General advice'}
          </p>
          <dl className={styles['academic-detail__facts']}>
            <div>
              <dt>Course code</dt>
              <dd>{post.courseCode || 'Not course-specific'}</dd>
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
            <div className={styles['academic-detail__actions']}>
              <Link
                to={'/academic/' + id + '/edit' + (searchParams.size ? '?' + searchParams : '')}
              >
                Edit experience
              </Link>
              <DeleteExperience
                title={post.title}
                onConfirm={async () => {
                  await deleteAcademicPost(id);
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

AcademicDetailPage.propTypes = {};

export default AcademicDetailPage;
