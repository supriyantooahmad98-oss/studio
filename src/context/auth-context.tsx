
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
    if (isMockUser) {
      try {
        // Try to sign in. If it fails, the user likely doesn't exist, so create it.
        return await signInWithEmailAndPassword(auth, email, pass);
      } catch (error: any) {
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
          // For this demo, we'll create the user if they don't exist, or sign them in if the password is "wrong"
          // In a real app, you would not want to do this.
          try {
            // Use a default password for mock users for this demo
            const userCredential = await createUserWithEmailAndPassword(auth, email, 'password');
            return userCredential;
          } catch(createError: any) {
            // If creating the user fails (e.g., already exists), try signing in again.
             if (createError.code === 'auth/email-already-in-use') {
                return signInWithEmailAndPassword(auth, email, 'password');
             }
             throw createError;
          }
        }
        throw error;
      }
    }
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
