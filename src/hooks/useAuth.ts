import { useState, useEffect, useCallback } from 'react';
import { adminService } from '../services/adminService';

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => adminService.isLoggedIn());

  useEffect(() => {
    setIsLoggedIn(adminService.isLoggedIn());
  }, []);

  const login = useCallback((username: string, password: string) => {
    const success = adminService.login(username, password);
    if (success) {
      setIsLoggedIn(true);
    }
    return success;
  }, []);

  const logout = useCallback(() => {
    adminService.logout();
    setIsLoggedIn(false);
  }, []);

  return { isLoggedIn, login, logout };
}
