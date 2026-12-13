import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';
function HomePage() {
  return (
    <div className="page-shell">
      <section className={styles.hero}>
        <div>
          <p className="eyebrow">Northeastern University · Boston</p>
          <h1>
            Student advice for
            <br />
            <em>life at Northeastern.</em>
          </h1>
          <p>
            Find a study routine, plan your commute or share a lesson you learned along the way.
          </p>
          <div className={styles.actions}>
            <Link className="primary" to="/academic">
              Explore academics
            </Link>
            <Link className="secondary" to="/campus">
              Browse campus life
            </Link>
          </div>
        </div>
        <img src="/boston.svg" alt="" width="540" height="382" />
      </section>
      <section className={styles.topics} aria-labelledby="topics">
        <h2 id="topics">Explore by topic</h2>
        <div>
          {[
            [
              'Group projects',
              '/academic?topic=group-projects',
              'M3 20v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3M9 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M16 4q6 3 0 6m1 4q4 0 4 6',
            ],
            [
              'Study tips',
              '/academic?topic=study-tips',
              'M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15',
            ],
            [
              'Commuting',
              '/campus?topic=commuting',
              'M5 17V6Q5 2 12 2t7 4v11H5ZM5 11h14M5 6h14M8 14h1m6 0h1M9 17l-4 5m10-5 4 5M7 20h10',
            ],
            ['Housing', '/campus?topic=housing', 'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9'],
          ].map(([label, url, path]) => (
            <Link key={url} to={url}>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d={path} />
              </svg>
              {label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.guide} aria-labelledby="how">
        <h2 id="how">How to use HuskyKit</h2>
        <ol>
          <li>
            <strong>Browse without an account</strong>Choose Academic or Campus Life. Search by
            keyword and apply filters to narrow the list.
          </li>
          <li>
            <strong>Read a student’s tips</strong>Open a title for the full story. Use the back link
            to keep your search. Demo posts are fictional examples.
          </li>
          <li>
            <strong>Share your experience</strong>Choose Share an experience, then sign in or
            register. Open your own post to edit or delete it.
          </li>
        </ol>
      </section>
    </div>
  );
}
HomePage.propTypes = {};
export default HomePage;
