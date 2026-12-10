import { Link } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';
import { useLang, useT } from '../context/LangContext.jsx';

export default function HomePanelCard({ panel }) {
  const lang = useLang();
  const t = useT();
  return (
    <article className="home-card">
      <h3 className="home-card-title">{t(panel.title)}</h3>
      <div className="home-card-img">
        <img src={panel.image} alt={t(panel.title)} loading="lazy" />
      </div>
      <div className="home-card-body">
        <p>{t(panel.text)}</p>
        {/* <Link to={`/${lang}/${panel.path}`} className="home-card-next" aria-label={t(panel.title)}>
          <FaChevronRight />
        </Link> */}
      </div>
    </article>
  );
}
