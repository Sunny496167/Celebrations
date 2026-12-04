import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './app/providers/AuthProvider';
import { AdminPage } from './modules/admin/AdminPage';
import { AboutPage } from './modules/about/AboutPage';
import { AuthPage } from './modules/auth/AuthPage';
import { CelebrationBuilderPage } from './modules/builder/CelebrationBuilderPage';
import { ContactPage } from './modules/contact/ContactPage';
import { DashboardPage } from './modules/dashboard/DashboardPage';
import { FeaturesPage } from './modules/features/FeaturesPage';
import { LandingPage } from './modules/landing/LandingPage';
import { PublicCelebrationPage } from './modules/public/PublicCelebrationPage';
import { TemplatesPage } from './modules/templates/TemplatesPage';

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-[#09090f]" />;
  if (!user) return <Navigate to="/auth" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/c/:slug" element={<PublicCelebrationPage />} />
          <Route path="/s/:slug" element={<PublicCelebrationPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/builder/:id"
            element={
              <ProtectedRoute>
                <CelebrationBuilderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
