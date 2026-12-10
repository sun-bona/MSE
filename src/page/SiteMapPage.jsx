import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import { navItems, topLinks } from '../data/navData.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function SiteMapPage() {
  const lang = useLang();
  const t = useT();
  const all = [...navItems];
  return (
    <>
      <PageBanner title={t({ kh: 'បណ្តាញផែនទី', en: 'Site Map' })} />
      <section className="container section-body">
        <div className="row g-4">
          {all.map((item) => (
            <div className="col-12 col-md-4" key={item.label.en}>
              <h5>
                {item.path ? <Link to={`/${lang}/${item.path}`}>{t(item.label)}</Link> : t(item.label)}
              </h5>
              <ul className="list-unstyled">
                {(item.children || []).map((c) => (
                  <li key={c.path}><Link to={`/${lang}/${c.path}`}>{t(c.label)}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-12 col-md-4">
            <ul className="list-unstyled">
              {topLinks.map((l) => (
                <li key={l.path}><Link to={`/${lang}/${l.path}`}>{t(l.label)}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
