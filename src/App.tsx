import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AppErrorBoundary } from './components/AppErrorBoundary';
import { LocaleProvider } from './i18n/LocaleContext';
import { getToken } from './lib/api';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import CareerPage from './pages/CareerPage';
import DetailPage from './pages/DetailPage';
import ProjectsCatalogPage from './pages/ProjectsCatalogPage';
import PublicHome from './pages/PublicHome';

function ProtectedAdmin() {
  return getToken() ? <AdminDashboard /> : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <AppErrorBoundary>
      <LocaleProvider>
        <Router>
          <Routes>
            <Route path="/" element={<PublicHome />} />
            <Route path="/services/:slug" element={<DetailPage type="service" />} />
            <Route path="/projects" element={<ProjectsCatalogPage />} />
            <Route path="/projects/:slug" element={<DetailPage type="project" />} />
            <Route path="/news/:slug" element={<DetailPage type="news" />} />
            <Route path="/applications/:slug" element={<DetailPage type="application" />} />
            <Route path="/products/:slug" element={<DetailPage type="product" />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/career/:slug" element={<DetailPage type="vacancy" />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedAdmin />} />
          </Routes>
        </Router>
      </LocaleProvider>
    </AppErrorBoundary>
  );
}

export default App;
