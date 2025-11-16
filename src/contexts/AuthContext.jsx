import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,
      loading: false,
      error: null,

      // Actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token, isAuthenticated: !!token }),
      setRole: (role) => set({ role }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      login: (userData, token, role) => {
        set({
          user: userData,
          token,
          role,
          isAuthenticated: true,
          error: null,
        });
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          role: null,
          error: null,
        });
      },

      clearError: () => set({ error: null }),

      // Selectors
      isAdmin: () => get().role === 'admin',
      isNGO: () => get().role === 'ngo',
      isVolunteer: () => get().role === 'volunteer',
      isDonor: () => get().role === 'donor',
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;
