import { Link, useLocation } from 'react-router-dom';
import { FaFacebookF } from 'react-icons/fa';
import { topLinks } from '../data/navData.js';
import { siteInfo } from '../data/siteInfo.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function TopBar() {
  const lang = useLang();
  const t = useT();
  const { pathname } = useLocation();
  const swap = (target) => pathname.replace(/^\/(kh|en)/, `/${target}`);

  return (
    <div className="top-bar">
      <div className="container d-flex flex-wrap justify-content-between align-items-center py-1">
        <ul className="top-links list-unstyled d-flex mb-0">
          {topLinks.map((l) => (
            <li key={l.path}>
              <Link to={`/${lang}/${l.path}`}>{t(l.label)}</Link>
            </li>
          ))}
        </ul>
        <div className="top-actions d-flex align-items-center gap-2">
          <a href={siteInfo.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="fb-btn">
            <FaFacebookF />
          </a>
          <Link to={swap('kh')} title="ភាសាខ្មែរ" className={`lang-btn ${lang === 'kh' ? 'active' : ''}`}>KH</Link>
          <Link to={swap('en')} title="English" className={`lang-btn ${lang === 'en' ? 'active' : ''}`}>EN</Link>
        </div>
      </div>
    </div>
  );
}
