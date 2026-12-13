import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navigation from './components/shared/Navigation';
import HomePage from './pages/HomePage';
import CampusListPage from './pages/CampusListPage';
import CampusDetailPage from './pages/CampusDetailPage';
import CampusFormPage from './pages/CampusFormPage';
import AcademicListPage from './pages/AcademicListPage';
import AcademicDetailPage from './pages/AcademicDetailPage';
import AcademicFormPage from './pages/AcademicFormPage';
import AuthPage from './pages/AuthPage';
import styles from './App.module.css';

function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previous = useRef(pathname);
  useEffect(() => {
    const section = pathname.split('/')[1];
    const area =
      {
        academic: 'Academic Experiences',
        campus: 'Campus Life',
        login: 'Log in',
        register: 'Create an account',
        '': 'Home',
      }[section] || 'Page not found';
    const action = pathname.endsWith('/new')
      ? 'Share • '
      : pathname.endsWith('/edit')
        ? 'Edit • '
        : pathname.split('/').length > 2
          ? 'Experience • '
          : '';
    document.title = action + area + ' | HuskyKit';
    if (previous.current !== pathname) {
      main.current.focus({ preventScroll: true });
      document.documentElement.scrollTop = 0;
      previous.current = pathname;
    }
  }, [pathname]);
  return (
    <>
      <a className={styles['skip']} href="#main-content">
        Skip to content
      </a>
      <Navigation />
      <main ref={main} tabIndex={-1} id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/campus" element={<CampusListPage />} />
          <Route path="/campus/new" element={<CampusFormPage />} />
          <Route path="/campus/:id" element={<CampusDetailPage />} />
          <Route path="/campus/:id/edit" element={<CampusFormPage />} />
          <Route path="/academic" element={<AcademicListPage />} />
          <Route path="/academic/new" element={<AcademicFormPage />} />
          <Route path="/academic/:id" element={<AcademicDetailPage />} />
          <Route path="/academic/:id/edit" element={<AcademicFormPage />} />
          <Route path="/login" element={<AuthPage key="login" mode="login" />} />
          <Route path="/register" element={<AuthPage key="register" mode="register" />} />
          <Route
            path="*"
            element={
              <div className={'page-shell'}>
                <h1>Page not found</h1>
                <p>That page does not exist. Use the navigation to return to HuskyKit.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}

App.propTypes = {};

export default App;
