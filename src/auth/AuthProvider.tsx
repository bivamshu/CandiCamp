
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
  } from "react";
  
  import type { Session, User } from "@supabase/supabase-js";
  import { supabase } from "../lib/supabase";
  
  interface AuthContextType {
    session: Session | null;
    user: User | null;
    loading: boolean;
    signOut: () => Promise<void>;
  }
  
  const AuthContext = createContext<AuthContextType | undefined>(
    undefined
  );
  
  interface AuthProviderProps {
    children: ReactNode;
  }
  
  export function AuthProvider({ children }: AuthProviderProps) {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      let mounted = true;
  
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (mounted) {
          setSession(session);
          setLoading(false);
        }
      });
  
      async function loadSession() {
        const { data, error } = await supabase.auth.getSession();
  
        if (!mounted) return;
  
        if (error) {
          console.error("Unable to restore session:", error.message);
        }
  
        setSession(data.session);
        setLoading(false);
      }
  
      loadSession();
  
      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }, []);
  
    async function signOut() {
      const { error } = await supabase.auth.signOut();
  
      if (error) {
        throw error;
      }
  
      setSession(null);
    }
  
    const value: AuthContextType = {
      session,
      user: session?.user ?? null,
      loading,
      signOut,
    };
  
    return (
      <AuthContext.Provider value={value}>
        {children}
      </AuthContext.Provider>
    );
  }
  
  export function useAuth() {
    const context = useContext(AuthContext);
  
    if (!context) {
      throw new Error("useAuth must be used inside AuthProvider.");
    }
  
    return context;
  }
  