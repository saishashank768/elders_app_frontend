import { useAuthStore } from '@contexts/AuthContext';

export const useAuth = () => {
  const store = useAuthStore();
  return {
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    role: store.role,
    loading: store.loading,
    error: store.error,
    login: store.login,
    logout: store.logout,
    setUser: store.setUser,
    setToken: store.setToken,
    setRole: store.setRole,
    setLoading: store.setLoading,
    setError: store.setError,
    clearError: store.clearError,
    isAdmin: store.isAdmin,
    isNGO: store.isNGO,
    isVolunteer: store.isVolunteer,
    isDonor: store.isDonor,
  };
};

export default useAuth;
