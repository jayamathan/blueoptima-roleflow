import { useAuth } from '@/contexts/AuthContext';
import { LoginForm } from '@/components/LoginForm';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Dashboard } from '@/components/Dashboard';

const Index = () => {
  const { user } = useAuth();

  // Show login form if user is not authenticated
  if (!user) {
    return <LoginForm />;
  }

  // Show role-based dashboard if user is authenticated
  return (
    <DashboardLayout>
      <Dashboard />
    </DashboardLayout>
  );
};

export default Index;
