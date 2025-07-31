import { useAuth } from '@/contexts/AuthContext';
import { DeveloperDashboard } from './dashboards/DeveloperDashboard';
import { ManagerDashboard } from './dashboards/ManagerDashboard';
import { DevSecOpsDashboard } from './dashboards/DevSecOpsDashboard';
import { CISODashboard } from './dashboards/CISODashboard';

export function Dashboard() {
  const { user } = useAuth();

  if (!user) return null;

  // Render the appropriate dashboard based on user role
  switch (user.role) {
    case 'developer':
      return <DeveloperDashboard />;
    case 'engineering_manager':
      return <ManagerDashboard />;
    case 'devsecops':
      return <DevSecOpsDashboard />;
    case 'ciso':
      return <CISODashboard />;
    default:
      return <DeveloperDashboard />;
  }
}