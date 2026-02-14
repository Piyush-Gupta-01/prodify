import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';
import { useAuthStore } from '@/stores/authStore';
import { ToastContainer } from '@/components/ui/Toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LandingPage } from '@/pages/Landing';
import { LoginPage } from '@/pages/auth/Login';
import { SignupPage } from '@/pages/auth/Signup';
import { OverviewPage } from '@/pages/dashboard/Overview';
import { RegisterProductPage } from '@/pages/dashboard/RegisterProduct';
import { MyProductsPage } from '@/pages/dashboard/MyProducts';
import { TransfersPage } from '@/pages/dashboard/Transfers';
import { AnalyticsPage } from '@/pages/dashboard/Analytics';
import { CounterfeitPage } from '@/pages/dashboard/Counterfeit';
import { SettingsPage } from '@/pages/dashboard/Settings';
import { ScanTrackPage } from '@/pages/dashboard/ScanTrack';
import { CompanySelectorPage } from '@/pages/dashboard/CompanySelector';
import { VerifyPage } from '@/pages/Verify';
import { isRouteAllowed } from '@/config/rolePermissions';
import type { UserRole } from '@/types';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

/** Redirects to company selector if logged in but no company selected (and has multiple) */
function CompanyGuard({ children }: { children: React.ReactNode }) {
  const { activeCompany, companies, selectedRole } = useAuthStore();
  // Consumer with no company → skip guard
  if (selectedRole === 'consumer') return <>{children}</>;
  // Multiple companies but none selected → go pick one
  if (companies.length > 1 && !activeCompany) return <Navigate to="/select-company" replace />;
  return <>{children}</>;
}

function RoleRoute({ children, path }: { children: React.ReactNode; path: string }) {
  const role = useAuthStore((s) => s.selectedRole);
  if (!isRouteAllowed(path, role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function RoleOnlyRoute({ children, roles }: { children: React.ReactNode; roles: UserRole[] }) {
  const role = useAuthStore((s) => s.selectedRole);
  if (!role || !roles.includes(role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

export default function App() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify/:productId" element={<VerifyPage />} />
        <Route path="/select-company" element={<ProtectedRoute><CompanySelectorPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><CompanyGuard><DashboardLayout /></CompanyGuard></ProtectedRoute>}>
          <Route index element={<OverviewPage />} />
          <Route path="register" element={<RoleRoute path="/dashboard/register"><RegisterProductPage /></RoleRoute>} />
          <Route path="products" element={<RoleRoute path="/dashboard/products"><MyProductsPage /></RoleRoute>} />
          <Route path="transfers" element={<RoleRoute path="/dashboard/transfers"><TransfersPage /></RoleRoute>} />
          <Route path="analytics" element={<RoleRoute path="/dashboard/analytics"><AnalyticsPage /></RoleRoute>} />
          <Route path="counterfeit" element={<RoleRoute path="/dashboard/counterfeit"><CounterfeitPage /></RoleRoute>} />
          <Route path="scan" element={<RoleOnlyRoute roles={['consumer']}><ScanTrackPage /></RoleOnlyRoute>} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}
