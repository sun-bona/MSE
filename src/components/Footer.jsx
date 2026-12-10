import { FaMapMarkerAlt, FaClock, FaEnvelope } from 'react-icons/fa';
import { siteInfo } from '../data/siteInfo.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function Footer() {
  const lang = useLang();
  const t = useT();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-md-4 text-center text-md-start">
            <img src={siteInfo.logoBottom} alt={siteInfo.name} className="footer-logo" />
            <h4 className="brand-title text-light fw-bold pt-3">{siteInfo.name}</h4>
          </div>
          <div className="col-12 col-md-4">
            <h6><FaClock /> {t(siteInfo.hoursTitle)}</h6>
            <p>{t(siteInfo.hours)}</p>
          </div>
          <div className="col-12 col-md-4">
            <p>
              <FaMapMarkerAlt />{' '}
              {siteInfo.address[lang].map((line) => (
                <span key={line} className="d-block">{line}</span>
              ))}
            </p>
            <p><FaEnvelope /> <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
