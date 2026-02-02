import { Outlet, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from './Header';

export default function Layout() {
  const { isAuthenticated, selectedSector } = useApp();

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to onboarding if no sector selected
  if (!selectedSector) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
