import Shareholder from '../../assets/images/Shareholder.png';
import '../../styles/shareholders.css';

const content = {
  breadcrumb: 'អំពីយើង | រចនាសម្ព័ន្ធ​',
  title: 'រចនាសម្ព័ន្ធ​',
  imageAlt: 'រចនាសម្ព័ន្ធ​',
  paragraphs: [
    '',
  ],
};

export default function OrganizationChartPage() {
  return (
    <div className="sh-page">
      <div className="container">
        <p className="sh-breadcrumb">{content.breadcrumb}</p>
        <h1 className="sh-title">{content.title}</h1>

        <figure className="sh-photo">
          <img src={Shareholder} alt={content.imageAlt} />
        </figure>

        <article className="sh-body">
          {content.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </article>
      </div>
    </div>
  );
}