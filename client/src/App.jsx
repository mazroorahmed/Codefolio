import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import DashboardLayout from './layouts/DashboardLayout';

// Auth pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Public pages
import PortfolioPage from './pages/PortfolioPage';
import NotFoundPage from './pages/NotFoundPage';

// Dashboard pages
import OverviewPage from './pages/dashboard/OverviewPage';
import ProfilePage from './pages/dashboard/ProfilePage';
import ProjectsPage from './pages/dashboard/ProjectsPage';
import SkillsPage from './pages/dashboard/SkillsPage';
import TemplatesPage from './pages/dashboard/TemplatesPage';
import PreviewPage from './pages/dashboard/PreviewPage';
import SettingsPage from './pages/dashboard/SettingsPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Root redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* ── Public auth routes ── */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* ── Primary public portfolio route ── */}
          <Route path="/portfolio/:username" element={<PortfolioPage />} />

          {/* ── Protected dashboard routes ── */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardLayout><OverviewPage /></DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <PrivateRoute>
                <DashboardLayout><ProfilePage /></DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/projects"
            element={
              <PrivateRoute>
                <DashboardLayout><ProjectsPage /></DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/skills"
            element={
              <PrivateRoute>
                <DashboardLayout><SkillsPage /></DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/templates"
            element={
              <PrivateRoute>
                <DashboardLayout><TemplatesPage /></DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/preview"
            element={
              <PrivateRoute>
                <DashboardLayout><PreviewPage /></DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <PrivateRoute>
                <DashboardLayout><SettingsPage /></DashboardLayout>
              </PrivateRoute>
            }
          />

          {/*
            ── Vanity URL route: /:username ──
            This MUST come after all named routes above.
            React Router matches routes top-to-bottom, so /login, /register,
            /dashboard, /portfolio are matched first. Only unmatched single-segment
            paths fall through to here (e.g. /masroor, /demo1).
            PortfolioPage handles the API call and 404 display internally.
          */}
          <Route path="/:username" element={<PortfolioPage />} />

          {/* Catch-all 404 — anything that doesn't match any route above */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
