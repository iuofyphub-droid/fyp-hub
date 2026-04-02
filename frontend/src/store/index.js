import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      
      logout: () => set({ user: null, token: null }),
      
      isAuthenticated: () => {
        const { token, user } = useAuthStore.getState();
        return !!token && !!user;
      }
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({ user: state.user, token: state.token })
    }
  )
);

export const useNotificationStore = create((set) => ({
  notification: null,
  
  showNotification: (message, type = 'success', duration = 3000) => {
    set({ notification: { message, type, id: Date.now() } });
    
    if (duration > 0) {
      setTimeout(() => {
        set({ notification: null });
      }, duration);
    }
  },
  
  clearNotification: () => set({ notification: null })
}));
