import { FaCommentDots, FaChartBar, FaStar, FaLeaf } from 'react-icons/fa';
import '../../styles/mse-branding.css';
const content = {
  breadcrumb: 'អំពីយើង | និមិត្តសញ្ញារបស់ហ្វូតាបា',
  title: 'និមិត្តសញ្ញារបស់ហ្វូតាបា',
  meaning: {
    title: 'និមិត្តសញ្ញា និងអត្ថន័យ',
    before: 'និមិត្តសញ្ញាសម្គាល់នេះ',
    after: 'គឺសំដៅលើគ្រួយនៃពន្លករបស់គ្រាប់ធញ្ញជាតិដ៏តូចមួយ ដែលបែកពន្លកចេញពីស្រទាប់ដី។',
    paragraphs: [
      'គ្រួយនៃពន្លករបស់គ្រាប់ធញ្ញជាតិដ៏តូចនេះ អាចលូតលាស់ជាឈើដ៏ធំមួយដើមនាពេលអនាគត ដ៏ឆាប់រហ័ស គឺអាស្រ័យលើការខិតខំបីបាច់ថែទាំ និងដាក់ជីយ៉ាងល្អិតល្អន់របស់យើងទាំងអស់គ្នា។',
      'ក្នុងន័យនេះ យើងខ្ញុំជាគ្រឹះស្ថាន ហ្វូតាបា មីក្រូហិរញ្ញវត្ថុ ភីអិលស៊ី ប្រៀបបានទៅនឹងគ្រឹះស្ថានហិរញ្ញវត្ថុដ៏តូចមួយ ដែលទើបតែចាប់ផ្តើមប្រតិបត្តិការរបស់ខ្លួនលើវិស័យហិរញ្ញវត្ថុ ក្នុងព្រះរាជាណាចក្រកម្ពុជាផងដែរ។ ហើយយើងខ្ញុំអាចអភិវឌ្ឍជាធនាគារឈានមុខមួយ ក្នុងព្រះរាជាណាចក្រកម្ពុជានាពេលអនាគតខាងមុខ ដើម្បីផ្តល់សេវាហិរញ្ញវត្ថុប្រកបដោយគុណភាពខ្ពស់ ធានាឲ្យបាននូវស្ថិរភាព និងផ្តល់អនាគតដ៏ត្រចះត្រចង់ បម្រើជូនសាធារណៈជនទាំងអស់របស់គ្រឹះស្ថាន ហ្វូតាបា មីក្រូហិរញ្ញវត្ថុ ភីអិលស៊ី ឬ ធនាគារ ហ្វូតាបា ប្រៀបដូចជាគ្រួយនៃពន្លកធញ្ញជាតិដ៏តូចរីកលូតលាស់ទៅជាដើមឈើដ៏ធំនាពេលអនាគតដ៏ខ្លីខាងមុខ។',
      'គ្រឹះស្ថានយើងខ្ញុំអាចអភិវឌ្ឍឆាប់រហ័សប្រៀបដូចនឹងដើមឈើដ៏ធំ គឺអាស្រ័យលើបុគ្គលិកគ្រប់លំដាប់ថ្នាក់នីមួយៗនៃគ្រឹះស្ថាន ហ្វូតាបា មីក្រូហិរញ្ញវត្ថុ ភីអិលស៊ី មានកិច្ចខិតខំប្រឹងប្រែងប្រកបដោយស្មារតីយកចិត្តទុកដាក់ខ្ពស់ផងដែរ ហើយក៏ពឹងផ្អែកលើទំហំទុន ដែលគ្រឹះស្ថានទទួលបានពីភាគទុនិករបស់ខ្លួន ដើម្បីបម្រើសេចក្តីត្រូវការរបស់អតិថិជនយើងខ្ញុំ។',
    ],
  },
  color: {
    title: 'ពណ៌',
    text: 'ពណ៌បៃតងនៃគ្រួយពន្លកគ្រាប់ធញ្ញជាតិ គឺសំដៅភាពយកចិត្តទុកដាក់លើបរិស្ថាន ភាពសុខដុម រវាងកំណើនសេដ្ឋកិច្ច និងនិរន្តរភាពបរិស្ថាននាពេលបច្ចុប្បន្ន និងតទៅអនាគតសម្រាប់ជំនាន់ក្រោយ។',
  },
  slogan: {
    title: 'ពាក្យស្លោក',
    text: 'សុបិនក្លាយជាការពិត',
  },
};

function BrandCard({ icon, title, className = '', children }) {
  return (
    <div className={`fb-card-wrap ${className}`}>
      <div className="fb-icon">{icon}</div>
      <span className="fb-dot" />
      <article className="fb-card">
        <h2>{title}</h2>
        {children}
      </article>
    </div>
  );
}

export default function MseBrandingPage() {
  const { meaning, color, slogan } = content;
  return (
    <div className="fb-page">
      <div className="container">
        <p className="fb-breadcrumb">{content.breadcrumb}</p>
        <h1 className="fb-title">{content.title}</h1>

        <div className="fb-layout">
          <BrandCard icon={<FaCommentDots />} title={meaning.title} className="fb-main">
            <p>
              {meaning.before} <FaLeaf className="fb-leaf" aria-hidden="true" /> {meaning.after}
            </p>
            {meaning.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </BrandCard>

          <div className="fb-side">
            <BrandCard icon={<FaChartBar />} title={color.title} className="fb-small">
              <p>{color.text}</p>
            </BrandCard>
            <BrandCard icon={<FaStar />} title={slogan.title} className="fb-small">
              <p className="fb-slogan">{slogan.text}</p>
            </BrandCard>
          </div>
        </div>
      </div>
    </div>
  );
}