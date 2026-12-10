import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';

export default function NotFound() {
  const lang = useLang();
  return (
    <section className="container section-body text-center">
      <h1>404</h1>
      <p>{lang === 'kh' ? 'រកមិនឃើញទំព័រនេះទេ។' : 'Page not found.'}</p>
      <Link className="btn btn-brand" to={`/${lang}/home`}>{lang === 'kh' ? 'ទំព័រដើម' : 'Home'}</Link>
    </section>
  );
}
