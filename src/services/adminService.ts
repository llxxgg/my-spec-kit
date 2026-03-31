import type { AdminSession } from '../types';

const SESSION_KEY = 'adminSession';

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

class AdminService {
  login(username: string, password: string): boolean {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const session: AdminSession = { loggedIn: true, username };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
  }

  getSession(): AdminSession {
    const stored = localStorage.getItem(SESSION_KEY);
    if (!stored) {
      return { loggedIn: false, username: '' };
    }
    return JSON.parse(stored) as AdminSession;
  }

  isLoggedIn(): boolean {
    return this.getSession().loggedIn;
  }
}

export const adminService = new AdminService();
