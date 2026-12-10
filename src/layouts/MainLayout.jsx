import { useEffect } from 'react';
import { Outlet, useParams, useLocation, Navigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import GoTop from '../components/GoTop.jsx';
import { LangContext } from '../context/LangContext.jsx';

export default function MainLayout() {
  const { lang } = useParams();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.lang = lang === 'en' ? 'en' : 'km';
  }, [pathname, lang]);

  if (lang !== 'kh' && lang !== 'en') return <Navigate to="/kh/home" replace />;

  return (
    <LangContext.Provider value={lang}>
      <Header />
      <main><Outlet /></main>
      <Footer />
      <GoTop />
    </LangContext.Provider>
  );
}
