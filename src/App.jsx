import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './page/Home.jsx';
import SectionPage from './page/SectionPage.jsx';
import ClientPage from './page/ClientPage.jsx';
import ContactPage from './page/ContactPage.jsx';
import LoanRequestPage from './page/LoanRequestPage.jsx';
import FeedbackPage from './page/FeedbackPage.jsx';
import CareerPage from './page/CareerPage.jsx';
import SiteMapPage from './page/SiteMapPage.jsx';
import MissionVisionPage from './page/AboutSubPage/MissionVisionPage.jsx';
import NotFound from './page/NotFound.jsx';
import MseBrandingPage from './page/AboutSubPage/MseBrandingPage.jsx';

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
        <Route path=":section/:slug" element={<SectionPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
