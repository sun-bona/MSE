import PageBanner from '../components/PageBanner.jsx';
import { useT } from '../context/LangContext.jsx';

export default function ClientPage() {
  const t = useT();
  return (
    <>
      <PageBanner title={t({ kh: 'អតិថិជន', en: 'Clients' })} />
      <section className="container section-body">
        <p className="text-muted">{t({ kh: 'ខ្លឹមសារទំព័រនេះមិនទាន់បានបញ្ចូលនៅឡើយទេ។', en: 'The content of this page has not been imported yet.' })}</p>
      </section>
    </>
  );
}
