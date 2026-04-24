import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authService } from "../services/auth.service";
import type { User } from "../types/domain";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, password: string) => void;
  restoreSession: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email, password) => {
        const { user } = authService.login({ email, password });
        set({ user, isAuthenticated: true });
      },
      register: (name, email, password) => {
        authService.register({ name, email, password });
        const { user } = authService.login({ email, password });
        set({ user, isAuthenticated: true });
      },
      restoreSession: () => {
        const session = authService.getSession();
        if (!session) return;
        const user = authService.getUserById(session.userId);
        if (user) set({ user, isAuthenticated: true });
      },
      logout: () => {
        authService.logout();
        set({ user: null, isAuthenticated: false });
      },
    }),
    { name: "flowzen-auth" },
  ),
);
