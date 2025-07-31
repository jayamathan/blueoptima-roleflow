import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  BarChart3,
  GitBranch,
  AlertTriangle,
  Settings,
  Shield,
  Users,
  FileText,
  Layers,
  PieChart,
  Workflow,
  BookOpen
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useAuth, type UserRole } from '@/contexts/AuthContext';

// Role-based navigation configuration
const navigationConfig: Record<UserRole, { label: string; items: Array<{ title: string; url: string; icon: any }> }[]> = {
  developer: [
    {
      label: 'My Work',
      items: [
        { title: 'Overview', url: '/dashboard', icon: BarChart3 },
        { title: 'My Issues', url: '/issues', icon: AlertTriangle },
        { title: 'Repositories', url: '/repositories', icon: GitBranch },
        { title: 'Settings', url: '/settings', icon: Settings },
      ]
    }
  ],
  engineering_manager: [
    {
      label: 'Team Management',
      items: [
        { title: 'Overview', url: '/dashboard', icon: BarChart3 },
        { title: 'Team Health', url: '/team', icon: Users },
        { title: 'Repositories', url: '/repositories', icon: GitBranch },
        { title: 'Alerts', url: '/alerts', icon: AlertTriangle },
        { title: 'Analytics', url: '/analytics', icon: PieChart },
        { title: 'Settings', url: '/settings', icon: Settings },
      ]
    }
  ],
  devsecops: [
    {
      label: 'Security Operations',
      items: [
        { title: 'Overview', url: '/dashboard', icon: BarChart3 },
        { title: 'Integrations', url: '/integrations', icon: Workflow },
        { title: 'Repositories', url: '/repositories', icon: GitBranch },
        { title: 'Pipeline Logs', url: '/pipelines', icon: Layers },
        { title: 'Policy Rules', url: '/policies', icon: Shield },
        { title: 'Settings', url: '/settings', icon: Settings },
      ]
    }
  ],
  ciso: [
    {
      label: 'Executive Dashboard',
      items: [
        { title: 'Overview', url: '/dashboard', icon: BarChart3 },
        { title: 'Risk Dashboard', url: '/risk', icon: Shield },
        { title: 'Compliance', url: '/compliance', icon: FileText },
        { title: 'Governance', url: '/governance', icon: BookOpen },
        { title: 'Reports', url: '/reports', icon: PieChart },
        { title: 'Settings', url: '/settings', icon: Settings },
      ]
    }
  ]
};

export function AppSidebar() {
  const { state } = useSidebar();
  const { user } = useAuth();
  const location = useLocation();
  const currentPath = location.pathname;

  if (!user) return null;

  const userNavigation = navigationConfig[user.role];
  const isCollapsed = state === 'collapsed';
  
  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'bg-primary text-primary-foreground font-medium' : 'hover:bg-accent';

  return (
    <Sidebar className={isCollapsed ? 'w-14' : 'w-64'} collapsible="icon">
      <SidebarContent>
        {userNavigation.map((group, groupIndex) => (
          <SidebarGroup key={groupIndex}>
            {!isCollapsed && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink to={item.url} end className={getNavCls}>
                        <item.icon className="h-4 w-4" />
                        {!isCollapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}