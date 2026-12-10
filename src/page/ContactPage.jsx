import PageBanner from '../components/PageBanner.jsx';
import { siteInfo } from '../data/siteInfo.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function ContactPage() {
  const lang = useLang();
  const t = useT();
  return (
    <>
      <PageBanner title={t({ kh: 'ទំនាក់ទំនង', en: 'Contact Us' })} />
      <section className="container section-body">
        <div className="row g-4">
          <div className="col-12 col-md-6">
            <h5>{t(siteInfo.hoursTitle)}</h5>
            <p>{t(siteInfo.hours)}</p>
            <h5>{t({ kh: 'អាសយដ្ឋាន', en: 'Address' })}</h5>
            <p>{siteInfo.address[lang].map((l) => <span className="d-block" key={l}>{l}</span>)}</p>
            <p>Email: <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></p>
            <p>Tel: {siteInfo.phone}</p>
            <p>{t({ kh: 'បណ្តឹង', en: 'Complaint' })}: {siteInfo.complaintPhones}</p>
          </div>
          <div className="col-12 col-md-6">
            {/* Map embed intentionally omitted: add the exact Google Maps embed URL of the head office here. */}
          </div>
        </div>
      </section>
    </>
  );
}
