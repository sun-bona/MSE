import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaFileAlt } from 'react-icons/fa';
import { contactBox } from '../data/homeData.js';
import { siteInfo } from '../data/siteInfo.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function ContactBox() {
  const lang = useLang();
  const t = useT();
  return (
    <aside className="contact-box">
      <h6>{t(contactBox.title)}</h6>
      <p className="phone"><FaPhoneAlt /> {siteInfo.phone}</p>
      <h6 className="complaint">{t(contactBox.complaintLabel)} : {siteInfo.complaintPhones}</h6>
      <p className="mb-0">
        <FaFileAlt /> <Link to={`/${lang}/feedback`}>{t(contactBox.formLabel)}</Link>
      </p>
    </aside>
  );
}
