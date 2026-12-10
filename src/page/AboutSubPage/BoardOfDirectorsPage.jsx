import member1 from '../../assets/images/board/member1.png';
import member2 from '../../assets/images/board/member2.png';
import member3 from '../../assets/images/board/member3.png';

import '../../styles/board.css';

const boardMembers = [
  { id: 'member1', image: member1, alt: 'លោក ច្រឹក ផល្លី ប្រធានក្រុមប្រឹក្សាភិបាល' },
  { id: 'member2', image: member2, alt: 'លោក ជុនីជី សាសាគី សមាជិកក្រុមប្រឹក្សាភិបាល' },
  { id: 'member3', image: member3, alt: 'លោក ង៉ែត សុវណ្ណារ៉ូ សមាជិកក្រុមប្រឹក្សាភិបាលឯករាជ្យ' },
];

const content = {
  breadcrumb: 'អំពីយើង | ក្រុមប្រឹក្សាភិបាល',
  title: 'ក្រុមប្រឹក្សាភិបាល',
};

export default function BoardOfDirectorsPage() {
  return (
    <div className="bd-page">
      <div className="container">
        <p className="bd-breadcrumb">{content.breadcrumb}</p>
        <h1 className="bd-title">{content.title}</h1>

        <section className="bd-box">
          {boardMembers.map((m) => (
            <figure className="bd-member" key={m.id}>
              <img src={m.image} alt={m.alt} loading="lazy" />
            </figure>
          ))}
        </section>
      </div>
    </div>
  );
}