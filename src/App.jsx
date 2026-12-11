
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import { LanguageProvider } from "./context/LanguageContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Partners from "./pages/Partners";
import Contact from "./pages/Contact";
// import Volunteers from "./pages/Volunteers";
import NotFound from "./pages/NotFound";
import QrAttendance from "./pages/QrAttendance";

import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminApplications from "./admin/pages/AdminApplications";
import AdminVolunteers from "./admin/pages/AdminVolunteers";
import AdminTeams from "./admin/pages/AdminTeams";
import AdminTeamDetail from "./admin/pages/AdminTeamDetail";
import AdminCertificates from "./admin/pages/AdminCertificates";
import AdminProjects from "./admin/pages/AdminProjects";
import AdminNews from "./admin/pages/AdminNews";
import AdminPartners from "./admin/pages/AdminPartners";
import AdminContacts from "./admin/pages/AdminContacts";

import { isAdminAuthenticated } from "./services/authService";

function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isAdminAuthenticated()) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

function SiteLayout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route path="/volunteers" element={<Volunteers />} /> */}
        <Route path="/qr-attendance" element={<QrAttendance />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}


function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />

        <Routes>
          <Route path="/*" element={<SiteLayout />} />

          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="volunteers" element={<AdminVolunteers />} />
            <Route path="teams" element={<AdminTeams />} />
            <Route path="teams/:teamId" element={<AdminTeamDetail />} />
            <Route path="certificates" element={<AdminCertificates />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="news" element={<AdminNews />} />
            <Route path="partners" element={<AdminPartners />} />
            <Route path="contacts" element={<AdminContacts />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;


