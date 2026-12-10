// import { useParams } from 'react-router-dom';
// import PageBanner from '../components/PageBanner.jsx';
// import { findNavLabel } from '../data/navData.js';
// import { useT } from '../context/LangContext.jsx';
// import { sectionContent } from '../data/sectionContent.js';
// import NotFound from './NotFound.jsx';


// export default function SectionPage() {
//   const { section, slug } = useParams();
//   const t = useT();
//   const path = `${section}/${slug}`;
//   const label = findNavLabel(path);
//   if (!label) return <NotFound />;
//   const content = sectionContent[path];

//   return (
//     <>
//       <PageBanner title={t(label)} />
//       <section className="container section-body">
//         {content ? (
//           content.image && <img className="img-fluid mb-3" src={content.image} alt={t(label)} />
//         ) : null}
//         {content ? (
//           t(content.body).split('\n').map((p, i) => <p key={i}>{p}</p>)
//         ) : (
//           <p className="text-muted">
//             {t({ kh: 'ខ្លឹមសារទំព័រនេះមិនទាន់បានបញ្ចូលនៅឡើយទេ។', en: 'The content of this page has not been imported yet.' })}
//           </p>
//         )}
//       </section>
//     </>
//   );
// }

// Comment បិត Code ទាំងអស់នេះព្រោះមិនចាំបាច់ប្រើប្រាស់ទេ។
// Comment បិត code មួយចំនួននៅកន្នុង NavData.js (findNavLabel)
// Comment បិត file SectionPage.jsx
// Comment បិត file sectionContent.jsx
// Comment បិត line 4 neg 38 ក្នុង file App.jsx
