import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'developer' | 'engineering_manager' | 'devsecops' | 'ciso';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  team?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User> = {
  'dev@blueoptima.com': {
    id: '1',
    name: 'Alex Chen',
    email: 'dev@blueoptima.com',
    role: 'developer',
    avatar: 'AC',
    team: 'Frontend Team'
  },
  'manager@blueoptima.com': {
    id: '2',
    name: 'Sarah Johnson',
    email: 'manager@blueoptima.com',
    role: 'engineering_manager',
    avatar: 'SJ',
    team: 'Platform Engineering'
  },
  'devsecops@blueoptima.com': {
    id: '3',
    name: 'Michael Rodriguez',
    email: 'devsecops@blueoptima.com',
    role: 'devsecops',
    avatar: 'MR',
    team: 'Security Team'
  },
  'ciso@blueoptima.com': {
    id: '4',
    name: 'Elena Williams',
    email: 'ciso@blueoptima.com',
    role: 'ciso',
    avatar: 'EW',
    team: 'Executive'
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers[email.toLowerCase()];
    if (foundUser) {
      setUser(foundUser);
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role: UserRole) => {
    if (user) {
      setUser({ ...user, role });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}