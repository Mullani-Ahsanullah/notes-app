// frontend/store/auth.ts
import { create } from "zustand";

interface AuthState {
  accessToken: string | null;
  userName: string | null;
  setAccessToken: (token: string) => void;
  setUserName: (name: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  userName: null,
  setAccessToken: (token) => set({ accessToken: token }),
  setUserName: (name) => set({ userName: name }),
  clearAuth: () => set({ accessToken: null, userName: null }),
}));
