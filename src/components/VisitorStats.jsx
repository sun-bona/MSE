import { siteInfo } from '../data/siteInfo.js';
import { useLang } from '../context/LangContext.jsx';

const labels = {
  kh: { today: 'ថ្ងៃនេះ', month: 'ខែនេះ', year: 'ឆ្នាំនេះ', total: 'សរុប' },
  en: { today: 'Today View', month: 'This Month', year: 'This Year', total: 'Total' },
};

export default function VisitorStats() {
  const lang = useLang();
  const l = labels[lang];
  const v = siteInfo.visitors;
  return (
    <table className="visitor-stats">
      <tbody>
        <tr><td>{l.today}</td><td>{v.today}</td><td>{l.month}</td><td>{v.month}</td></tr>
        <tr><td>{l.year}</td><td>{v.year}</td><td>{l.total}</td><td>{v.total}</td></tr>
      </tbody>
    </table>
  );
}
