import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './page/Home.jsx';
// import SectionPage from './page/SectionPage.jsx';
import ClientPage from './page/ClientPage.jsx';
import ContactPage from './page/ContactPage.jsx';
import LoanRequestPage from './page/LoanRequestPage.jsx';
import FeedbackPage from './page/FeedbackPage.jsx';
import CareerPage from './page/CareerPage.jsx';
import SiteMapPage from './page/SiteMapPage.jsx';
import MissionVisionPage from './page/AboutSubPage/MissionVisionPage.jsx';
import NotFound from './page/NotFound.jsx';
import MseBrandingPage from './page/AboutSubPage/MseBrandingPage.jsx';
import HistoryPage from './page/AboutSubPage/HistoryPage.jsx';
import ShareholdersPage from './page/AboutSubPage/ShareholdersPage.jsx';
import BoardOfDirectorsPage from './page/AboutSubPage/BoardOfDirectorsPage.jsx';
import ChairmanMessagePage from './page/AboutSubPage/ChairmanMessagePage.jsx';
import CEOMessagePage from './page/AboutSubPage/CEOMessagePage.jsx';
import ManagementPage from './page/AboutSubPage/ManagementPage.jsx';
import OrganizationChartPage from './page/AboutSubPage/OrganizationChartPage.jsx';
import AwardsLicensesPage from './page/AboutSubPage/AwardsLicensesPage.jsx';
import BusinessLoanPage from './page/ProductSubPage/BusinessLoanPage.jsx';
import HousingLoanPage from './page/ProductSubPage/HousingLoanPage.jsx';
import AgricultureLoanPage from './page/ProductSubPage/AgricultureLoanPage.jsx';
import ConsumptionLoanPage from './page/ProductSubPage/ConsumptionLoanPage.jsx';
import EducationLoanPage from './page/ProductSubPage/EducationLoanPage.jsx';
import EmployeeLoanPage from './page/ProductSubPage/EmployeeLoanPage.jsx';
import StaffLoanPage from './page/ProductSubPage/StaffLoanPage.jsx';
import VehicleAndEquipmentLoanPage from './page/ProductSubPage/VehicleAndEquipmentLoanPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/kh/home" replace />} />
      <Route path="/:lang" element={<MainLayout />}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="client" element={<ClientPage />} />
        <Route path="career" element={<CareerPage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        <Route path="online-loan-request" element={<LoanRequestPage />} />
        <Route path="page/contact-us" element={<ContactPage />} />
        <Route path="page/site-map" element={<SiteMapPage />} />
        <Route path="about-us/mission-vision" element={<MissionVisionPage />} />
        <Route path="about-us/futaba-branding" element={<MseBrandingPage />} />
        <Route path="about-us/history" element={<HistoryPage />} />
        <Route path="about-us/shareholders" element={<ShareholdersPage />} />
        <Route path="about-us/board-of-directors" element={<BoardOfDirectorsPage />} />
        <Route path="about-us/chairman-message" element={<ChairmanMessagePage />} />
        <Route path="about-us/president-message" element={<CEOMessagePage />} />
        <Route path="about-us/management" element={<ManagementPage />} />
        <Route path="about-us/organization-chart" element={<OrganizationChartPage />} />
        <Route path="about-us/awards-licenses" element={<AwardsLicensesPage />} />
        <Route path="product/business-loans" element={<BusinessLoanPage />} />
        <Route path="product/housing-loans" element={<HousingLoanPage /> }/>
        <Route path="product/agriculture-loans" element={<AgricultureLoanPage /> }/>
        <Route path="product/consumption-loans" element={<ConsumptionLoanPage /> }/>
        <Route path="product/education-loan" element={<EducationLoanPage /> }/>
        <Route path="product/employee-loan" element={ <EmployeeLoanPage /> }/>
        <Route path="product/staff-loan" element={ <StaffLoanPage /> }/>
        <Route path="product/vehicle-and-equipment-loan" element={ <VehicleAndEquipmentLoanPage /> }/>
        {/* <Route path=":section/:slug" element={<SectionPage />} /> */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
