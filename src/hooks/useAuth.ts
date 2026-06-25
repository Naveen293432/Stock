import { useState, useEffect } from 'react';
import { User, AuthState } from '../types/stock';

const ADMIN_USER: User = {
  id: 'admin-1',
  fullName: 'Admin User',
  phone: '1234567890',
  email: 'admin@admin.com',
  password: 'admin',
  role: 'admin',
  approved: true,
  createdAt: new Date().toISOString(),
};

const DB_MANAGER_USER: User = {
  id: 'dbmanager-1',
  fullName: 'DB Manager',
  phone: '0987654321',
  email: 'db@db.com',
  password: 'db',
  role: 'dbmanager',
  approved: true,
  createdAt: new Date().toISOString(),
};

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });

  const [users, setUsers] = useState<User[]>([ADMIN_USER, DB_MANAGER_USER]);

  useEffect(() => {
    let initialUsers = [ADMIN_USER, DB_MANAGER_USER];
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      const parsed = JSON.parse(storedUsers);
      // Ensure pre-defined users are included
      const existingEmails = new Set(parsed.map((u: User) => u.email));
      if (!existingEmails.has(ADMIN_USER.email)) {
        parsed.push(ADMIN_USER);
      }
      if (!existingEmails.has(DB_MANAGER_USER.email)) {
        parsed.push(DB_MANAGER_USER);
      }
      initialUsers = parsed;
    }
    setUsers(initialUsers);
    localStorage.setItem('users', JSON.stringify(initialUsers));

    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      setAuthState(JSON.parse(storedAuth));
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password && u.approved);
    if (user) {
      const newAuthState = { isAuthenticated: true, user };
      setAuthState(newAuthState);
      localStorage.setItem('auth', JSON.stringify(newAuthState));
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuthState({ isAuthenticated: false, user: null });
    localStorage.removeItem('auth');
  };

  const register = (fullName: string, phone: string, email: string, password: string): boolean => {
    if (users.some(u => u.email === email)) {
      return false; // Email already exists
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      fullName,
      phone,
      email,
      password,
      role: 'user',
      approved: false,
      createdAt: new Date().toISOString(),
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return true;
  };

  const approveUser = (userId: string) => {
    const updatedUsers = users.map(u => u.id === userId ? { ...u, approved: true } : u);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const getPendingUsers = () => users.filter(u => !u.approved);

  return {
    authState,
    login,
    logout,
    register,
    approveUser,
    getPendingUsers,
    users,
  };
}