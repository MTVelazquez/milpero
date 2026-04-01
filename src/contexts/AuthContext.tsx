import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate, useLocation } from 'react-router-dom';
import { logSecurityEvent, detectAnomalousActivity } from '@/lib/security';

export interface Profile {
  id: string;
  nombre: string | null;
  apellido: string | null;
  telefono: string | null;
  empresa: string | null;
  rol: string | null;
  plan: string;
  onboarding_completado: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  profileLoading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const fetchProfile = async (userId: string) => {
    setProfileLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      if (!error && data) {
        setProfile(data as Profile);
        return data as Profile;
      }
    } catch (e) {
      console.error('Error fetching profile:', e);
    } finally {
      setProfileLoading(false);
    }
    return null;
  };

  const refreshProfile = async () => {
    if (user) await fetchProfile(user.id);
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);

        if (session?.user) {
          // Defer profile fetch to avoid Supabase deadlock
          setTimeout(() => fetchProfile(session.user.id), 0);
        } else {
          setProfile(null);
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
      if (session?.user) {
        fetchProfile(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Redirect to onboarding if profile exists but onboarding not completed
  useEffect(() => {
    if (loading || profileLoading || !user || !profile) return;
    
    const publicRoutes = ['/', '/about', '/pricing', '/contact', '/privacy', '/onboarding', '/auth'];
    const isPublicRoute = publicRoutes.some(r => location.pathname === r) || location.pathname.startsWith('/addons/');
    
    if (!profile.onboarding_completado && !isPublicRoute && location.pathname !== '/onboarding') {
      navigate('/onboarding', { replace: true });
    }
  }, [profile, loading, profileLoading, user, location.pathname, navigate]);

  const signUp = async (email: string, password: string) => {
    const redirectUrl = `${window.location.origin}/`;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: redirectUrl },
    });
    if (error) {
      logSecurityEvent('auth.signup.failure', { reason: error.message });
    } else {
      logSecurityEvent('auth.signup.success', { email });
    }
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      logSecurityEvent('auth.login.failure', { reason: error.message });
      detectAnomalousActivity('auth.login.failure', 60_000, 10);
    } else {
      logSecurityEvent('auth.login.success');
      // Profile fetch will happen via onAuthStateChange, redirect handled by useEffect
      navigate('/mi-campo');
    }
    return { error };
  };

  const signOut = async () => {
    logSecurityEvent('auth.logout');
    await supabase.auth.signOut();
    setProfile(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, session, profile, loading, profileLoading, signUp, signIn, signOut, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
