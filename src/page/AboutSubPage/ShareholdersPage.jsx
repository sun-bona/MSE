import Shareholder from '../../assets/images/Shareholder.png';
import '../../styles/shareholders.css';

const content = {
  breadcrumb: 'អំពីយើង | ភាគទុនិក',
  title: 'ភាគទុនិក',
  imageAlt: 'លោក Yosuke SASAKI ភាគទុនិក',
  paragraphs: [
    'AZUMA & Co.,Ltd. ជាភាគទុនិកឯកកម្មសិទ្ធិកាន់កាប់លើភាគហ៊ុន ១០០% របស់គ្រឹះស្ថាន ហ្វូតាបា មីក្រូហិរញ្ញវត្ថុ ភីអិលស៊ី សូមសម្តែងនូវសុឆន្ទៈ ដើម្បីរួមចំណែកកាត់បន្ថយភាពក្រីក្ររបស់ពលរដ្ឋកម្ពុជា។',
    'AZUMA & Co.,Ltd. ជាសហគ្រាសជប៉ុនសុទ្ធសាធ ដែលរូបខ្ញុំ Yosuke SASAKI ជាជនជាតិជប៉ុន ទទួលកាន់កាប់លើភាគហ៊ុន ១០០% និងមានតួនាទីជាប្រធាននាយក នៃសហគ្រាស AZUMA & Co.,Ltd. យើងខ្ញុំមានកិត្តិយសក្រៃលែងក្នុងនាមជានីតិបុគ្គលនៃសហគ្រាស AZUMA & Co.,Ltd. ដែលបានចូលរួមចំណែកក្នុងនាមជាអ្នកផ្តល់ហិរញ្ញប្បទាន និងថែរក្សាអ្នកជំនាន់ក្រោយ ក៏ដូចជាជួយលើកកម្ពស់កម្រិតស្តង់ដារការរស់នៅរបស់ពលរដ្ឋកម្ពុជាឲ្យកាន់តែប្រសើរឡើងៗ នៅព្រះរាជាណាចក្រកម្ពុជា ដោយផ្អែកលើគោលការណ៍តម្លាភាពប្រសិទ្ធភាព និងការផ្តល់សេវាហិរញ្ញប្បទានប្រកបដោយនិរន្តរភាពយូរអង្វែងរបស់គ្រឹះស្ថាន ហ្វូតាបា មីក្រូហិរញ្ញវត្ថុ ភីអិលស៊ី យើងខ្ញុំ។',
  ],
};

export default function ShareholdersPage() {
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