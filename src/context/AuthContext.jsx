import { createContext, useContext, useState } from 'react';
import { storageService } from '../services/storageService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => storageService.getUsers());
  const [currentUser, setCurrentUser] = useState(() => storageService.getSession());
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (email, password, expectedRole = null) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!matched) {
      return { ok: false, error: 'Invalid email address or password.' };
    }

    if (expectedRole && matched.role !== expectedRole) {
      return {
        ok: false,
        error: `This account is registered as "${matched.role}". Please select the matching portal role.`,
      };
    }

    if (matched.status === 'Suspended') {
      return { ok: false, error: 'This demo account is suspended. Contact an administrator.' };
    }

    storageService.saveSession(matched);
    const { password: _omitted, ...safeUser } = matched;
    setCurrentUser(safeUser);
    showToast(`Welcome back, ${matched.name}.`, 'success');
    return { ok: true, user: safeUser };
  };

  const register = (payload) => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const prefix = payload.role === 'employee' ? 'EMP' : 'STU';
    const newUser = {
      id: `usr-${Date.now()}`,
      name: payload.name.trim(),
      email: normalizedEmail,
      password: payload.password,
      role: payload.role,
      institutionId:
        payload.institutionId?.trim() ||
        `${prefix}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      department: payload.department.trim(),
      phone: payload.phone?.trim() || 'Not provided',
      status: 'Active',
      joinedAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    storageService.saveUsers(updatedUsers);
    storageService.saveSession(newUser);
    const { password: _omitted, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    showToast(`Account created for ${newUser.name}.`, 'success');
    return { ok: true, user: safeUser };
  };

  const toggleUserStatus = (userId) => {
    const updated = users.map((u) => {
      if (u.id !== userId || u.role === 'admin') return u;
      return { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' };
    });
    setUsers(updated);
    storageService.saveUsers(updated);
    showToast('User account status updated.', 'info');
  };

  const logout = () => {
    storageService.saveSession(null);
    setCurrentUser(null);
    showToast('You have been signed out.', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        toasts,
        showToast,
        dismissToast,
        login,
        register,
        logout,
        toggleUserStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
