import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ClientAuthService,
  getClientAuthService,
  type AuthState,
  type AuthSession
} from './authService';

interface AuthContextValue {
  state: AuthState;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (
    email: string,
    pass: string,
    displayName?: string,
    activePersonaId?: string,
    migrateAnonymous?: boolean
  ) => Promise<void>;
  logout: () => Promise<void>;
  deleteCloudAccount: (confirmation: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode; authService?: ClientAuthService }> = ({
  children,
  authService
}) => {
  const service = authService || getClientAuthService();
  const [state, setState] = useState<AuthState>(service.getState());
  const [session, setSession] = useState<AuthSession | null>(service.getSession());

  useEffect(() => {
    const unsubscribe = service.subscribe((newState, newSession) => {
      setState(newState);
      setSession(newSession);
    });

    void service.init();

    return unsubscribe;
  }, [service]);

  const login = async (email: string, pass: string) => {
    await service.login(email, pass);
  };

  const signup = async (
    email: string,
    pass: string,
    displayName?: string,
    activePersonaId?: string,
    migrateAnonymous = true
  ) => {
    await service.signup(email, pass, displayName, activePersonaId, migrateAnonymous);
  };

  const logout = async () => {
    await service.logout();
  };

  const deleteCloudAccount = async (confirmation: string) => {
    await service.deleteCloudAccount(confirmation);
  };

  const refresh = async () => {
    await service.init();
  };

  return (
    <AuthContext.Provider
      value={{
        state,
        session,
        isAuthenticated: state === 'authenticated',
        isLoading: state === 'unknown' || state === 'authenticating',
        login,
        signup,
        logout,
        deleteCloudAccount,
        refresh
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
