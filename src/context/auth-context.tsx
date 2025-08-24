
'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { storeKeepers } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<any>;
  logout: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    const isMockUser = storeKeepers.some(keeper => keeper.email === email);
    const mockPassword = 'pass@123';
    
    if (isMockUser) {
      try {
        // For mock users, always attempt to sign in with the specified password.
        return await signInWithEmailAndPassword(auth, email, pass);
      } catch (error: any) {
        // If the user doesn't exist, create them with the mock password.
        if (error.code === 'auth/user-not-found') {
          try {
            return await createUserWithEmailAndPassword(auth, email, mockPassword);
          } catch(createError: any) {
            // If creation fails because the user already exists (race condition), sign in again.
            if (createError.code === 'auth/email-already-in-use') {
               return signInWithEmailAndPassword(auth, email, mockPassword);
            }
            throw createError;
          }
        }
        // If sign-in fails for a reason other than user-not-found, re-throw the error.
        // This includes incorrect password for existing mock users.
        throw error;
      }
    }
    // For non-mock users, proceed with standard authentication.
    return signInWithEmailAndPassword(auth, email, pass);
  };

  const logout = () => {
    return signOut(auth);
  }

  const value = {
    user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
