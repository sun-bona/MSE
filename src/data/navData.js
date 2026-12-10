// path is relative to /:lang/ . Items with `children` render as dropdowns.
export const navItems = [
  { label: { kh: 'ទំព័រដើម', en: 'Home' }, path: 'home' },
  {
    label: { kh: 'អំពីយើង', en: 'About Us' },
    children: [
      { label: { kh: 'ទស្សនៈវិស័យ បេសកកម្ម​ និងតម្លៃស្នូល', en: 'Vision, Mission & Core Values' }, path: 'about-us/mission-vision' },
      { label: { kh: 'និមិត្តសញ្ញារបស់ហ្វូតាបា', en: 'Futaba Branding' }, path: 'about-us/futaba-branding' },
      { label: { kh: 'ប្រវត្តិសង្ខេប', en: 'History' }, path: 'about-us/history' },
      { label: { kh: 'ភាគទុនិក', en: 'Shareholders' }, path: 'about-us/shareholders' },
      { label: { kh: 'ក្រុមប្រឹក្សាភិបាល', en: 'Board of Directors' }, path: 'about-us/board-of-directors' },
      { label: { kh: 'សាររបស់ប្រធានក្រុមប្រឹក្សាភិបាល', en: "Chairman's Message" }, path: 'about-us/chairman-message' },
      { label: { kh: 'សាររបស់នាយកប្រតិបត្តិ', en: "President's Message" }, path: 'about-us/president-message' },
      { label: { kh: 'គណៈគ្រប់គ្រង', en: 'Management' }, path: 'about-us/management' },
      { label: { kh: 'រចនាសម្ព័ន្ធ​', en: 'Organization Chart' }, path: 'about-us/organization-chart' },
      { label: { kh: 'ពានរង្វាន់ និងអាជ្ញាប័ណ្ណ', en: 'Awards & Licenses' }, path: 'about-us/awards-licenses' },
    ],
  },
  {
    label: { kh: 'ផលិតផល', en: 'Products' },
    children: [
      { label: { kh: 'ឥណទានអាជីវកម្ម', en: 'Business Loans' }, path: 'product/business-loans' },
      { label: { kh: 'ឥណទានគេហដ្ឋាន', en: 'Housing Loans' }, path: 'product/housing-loans' },
      { label: { kh: 'ឥណទានកសិកម្ម', en: 'Agriculture Loans' }, path: 'product/agriculture-loans' },
      { label: { kh: 'ឥណទានប្រើប្រាស់ផ្ទាល់ខ្លួន', en: 'Consumption Loans' }, path: 'product/consumption-loans' },
      { label: { kh: 'ឥណទានសិក្សា', en: 'Education Loan' }, path: 'product/education-loan' },
      { label: { kh: 'ឥណទាននិយោជិត', en: 'Employee Loan' }, path: 'product/employee-loan-' },
      { label: { kh: 'ឥណទានបុគ្គលិក', en: 'Staff Loan' }, path: 'product/staff-loan' },
      { label: { kh: 'ឥណទានយានយន្ត និងបរិក្ខារប្រើប្រាស់', en: 'Vehicle and Equipment Loan' }, path: 'product/vehicle-and-equipment-loan' },
    ],
  },
  {
    label: { kh: 'ព័ត៌មាន', en: 'Media' },
    children: [
      { label: { kh: 'ពត៌មានថ្មីៗ', en: 'News' }, path: 'media/news' },
      { label: { kh: 'សាលរូបភាព', en: 'Photo Gallery' }, path: 'media/photo' },
      { label: { kh: 'វីដេអូ', en: 'Video' }, path: 'media/video' },
      { label: { kh: 'ថ្ងៃឈប់សម្រាក', en: 'Public Holiday' }, path: 'media/public-holiday' },
    ],
  },
  {
    label: { kh: 'របាយការណ៍', en: 'Reports' },
    children: [
      { label: { kh: 'របាយការណ៍ហិរញ្ញវត្ថុ', en: 'Financial Performance' }, path: 'report/financial-performance' },
      { label: { kh: 'ប្រតិបត្តិការណ៍សំខាន់ៗ', en: 'Operation Highlight' }, path: 'report/operation-highlight' },
      { label: { kh: 'របាយការណ៍ប្រចាំឆ្នាំ', en: 'Annual Report' }, path: 'report/annual-report' },
    ],
  },
  { label: { kh: 'អតិថិជន', en: 'Clients' }, path: 'client' },
  { label: { kh: 'ទំនាក់ទំនង', en: 'Contact Us' }, path: 'page/contact-us' },
  // { label: { kh: 'សំណើឥណទាន', en: 'Online Loan Request' }, path: 'online-loan-request' },
  // { label: { kh: 'សំនូមពរ', en: 'Feedback' }, path: 'feedback' },
];

export const topLinks = [
  { label: { kh: 'ឱកាសការងារ', en: 'Career' }, path: 'career' },
  { label: { kh: 'មតិយោបល់', en: 'Feedback' }, path: 'feedback' },
  { label: { kh: 'បណ្តាញផែនទី', en: 'Site Map' }, path: 'page/site-map' },
];


////បញ្ហារមើលក្នុង SectionPage.jsx ហេតុអ្វីបានជា បិត 


// Flat lookup used by SectionPage to find a page title from its URL
// export const findNavLabel = (path) => {
//   for (const item of navItems) {
//     if (item.path === path) return item.label;
//     for (const c of item.children || []) if (c.path === path) return c.label;
//   }
//   return null;
// };

