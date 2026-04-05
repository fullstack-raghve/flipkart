import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Consume auth state and actions.
 * Must be used inside <AuthProvider>.
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>');
  }
  return ctx;
}
