import logo from "../assets/images/logo.png";

export const siteInfo = {
  name: 'MSE Capital PLC',
  // logo: 'https://www.futabamfi.com.kh/images/logo.png',
  logo: logo,
  // logoBottom: 'https://www.futabamfi.com.kh/images/logo-bottom.png',
  logoBottom: logo,
  facebook: 'https://www.facebook.com/Futaba-Microfinance-Plc-757895037662001/?fref=ts',
  email: 'info@futabamfi.com.kh',
  phone: '070 312 333',
  complaintPhones: '070 229 333 / 017 237 885',
  hours: {
    kh: 'ចន្ទ - សុក្រ ៨:០០ព្រឹក - ៤:០០ល្ងាច',
    en: 'Mon - Fri 8:00 AM - 4:00 PM',
  },
  hoursTitle: { kh: 'ម៉ោងបម្រើការងារ ៖', en: 'Working hours:' },
  address: {
    kh: [
      'ផ្ទះលេខ៧១៦&៧២០ ផ្លូវបឹងទទឹងថ្ងៃ ភូមិគៀនឃ្លាំង សង្កាត់ជ្រោយចង្វារ ខណ្ឌជ្រោយចង្វារ រាជធានីភ្នំពេញ។',
      'House:716&720, Boeung Torteung Thngai Street, Phum Kien Khleang, Sangkat Chrouy Changvar, Khan Chrouy Changvar, Phnom Penh.',
    ],
    en: [
      'No. 47, Yothapol Khemarak Phoumin Blvd, Phum 1',
      'Sangkat Tuol Tumpung 2, Khan Chamkarmon',
      'Phnom Penh.',
    ],
  },
  // Visitor counters are server-side on the original site. Static values here;
  // replace with an API call when a backend is available.
  visitors: { today: 11, month: 92, year: 11055, total: 191064 },
};
