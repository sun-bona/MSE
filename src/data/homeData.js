const IMG = 'https://www.futabamfi.com.kh/files/home_image/';

import img1 from '../assets/images/slides/img1.jpg';
import img2 from '../assets/images/slides/img2.jpg';
import img3 from '../assets/images/slides/img3.jpg';
import img4 from '../assets/images/slides/img4.jpg';
import img5 from '../assets/images/slides/img5.jpg';
import img6 from '../assets/images/slides/img6.jpg';

// Hero slider titles come from the original site. Slide photos were not
// available from the page text, so each slide uses a brand gradient (see README).
export const heroSlides = [
  { title: { kh: 'ឥណទាននិយោជិត', en: 'Employee Loan' }, path: 'product/employee-loan-', image: img1 },
  { title: { kh: 'ឥណទានកសិកម្ម', en: 'Agriculture Loan' }, path: 'product/agriculture-loans', image: img2 },
  { title: { kh: 'កម្ចីគ្មានទ្រព្យធានា', en: 'Unsecured Loan' }, path: 'product/consumption-loans', image: img3 },
  { title: { kh: 'ពានរង្វាន់', en: 'Awards' }, path: 'about-us/awards-licenses', image: img4 },
  { title: { kh: 'ប្រកាសការងារ', en: 'Job Announcement' }, path: 'career', image: img5 },
  { title: { kh: 'ឥណទានអាជីវកម្ម', en: 'Business Loan' }, path: 'product/business-loans', image: img6 },
];

export const homePanels = [
  {
    id: 'president',
    title: { kh: 'សាររបស់លោកនាយកប្រតិបត្តិ', en: "President's Message" },
    image: IMG + '1_piseth-home.jpg',
    text: {
      kh: 'គ្រឹះស្ថាន ហ្វូតាបា មីក្រូ​ហិរញ្ញ​វត្ថុ ភី​អិល​ស៊ី បាន​ទទួល​អាជ្ញា​ប័ណ្ណ​ជា​ស្ថាប័ន​ហិរញ្ញ​វត្ថុ ពី​ធនា​គារ​ជាតិ​នៃ​កម្ពុជា ដើម្បី​​ប្រកប​សកម្ម​ភាព​អាជីវ​កម្ម នៅ​ថ្ងៃ​ទី១៦ ខែ​ធ្នូ ឆ្នាំ​២០១៥​។ ដោយ​មើល​ឃើញ​ពី​ដំណើរ​ការ​ជា​វិជ្ជ​មាន​នៃ​ការ​ប្រតិ​បត្តិ',
      en: 'Futaba Microfinance Plc received its license as a financial institution from the National Bank of Cambodia to conduct business on 16 December 2015. Seeing the positive progress of its operations',
    },
    path: 'about-us/president-message',
  },
  {
    id: 'news',
    title: { kh: 'ព័ត៌មានថ្មីៗ', en: 'Latest News' },
    image: IMG + '3_vehicle-1.jpg',
    text: {
      kh: 'ជាប្រភេទកម្ចីដែលផ្តល់ជូនអតិថិជនទូទៅ ដែលពួកគាត់មានតម្រូវការទិញ ឧបករណ៍ - សម្ភារៈប្រើប្រាស់ផ្សេងៗដូចជា ម៉ូតូ រ៉ឺម៉កកង់បី',
      en: 'A loan type offered to general customers who need to buy equipment and supplies such as motorbikes and tuk-tuk trailers.',
    },
    path: 'media/news',
  },
  {
    id: 'loans',
    title: { kh: 'ប្រភេទឥណទាន ហ្វូតាបា', en: 'Futaba Loan Types' },
    image: IMG + '5_HL.jpg',
    text: {
      kh: 'ផ្តល់ជូនអតិថិជនទូទៅដែលមានតម្រូវការទិញផ្ទះ ឬសាងសង់ផ្ទះសម្រាប់ស្នាក់នៅ',
      en: 'Offered to general customers who need to buy or build a house to live in.',
    },
    path: 'product/housing-loans',
  },
];

export const contactBox = {
  title: { kh: 'ការសាកសួរ ឬបណ្តឹងសូមទាក់ទងមក​យើង', en: 'Any inquiry or complaints please contact us' },
  complaintLabel: { kh: 'បណ្តឹង', en: 'Complaint' },
  formLabel: { kh: 'ទម្រង់ដំណើរការបណ្តឹង', en: 'Complaint Processing Form' },
};
