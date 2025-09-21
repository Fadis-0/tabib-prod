import { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from './supabaseClient';
import { Doctor } from './types';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  doctor: Doctor | null;
  loading: boolean;
  updateDoctor: (updatedProfile: Partial<Doctor>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const setData = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        console.error('Error getting session:', error);
        setLoading(false);
        return;
      }

      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        const { data: doctorData, error: doctorError } = await supabase
          .from('doctors')
          .select('*, specialty:specialties(id, name)')
          .eq('id', session.user.id)
          .single();

        if (doctorError) {
          console.error('Error fetching doctor profile:', doctorError);
        } else {
          setDoctor({ ...doctorData, email: session.user.email, wilaya: doctorData.wilaya });
        }
      }
      setLoading(false);
    };

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase
          .from('doctors')
          .select('*, specialty:specialties(id, name)')
          .eq('id', session.user.id)
          .single()
          .then(({ data, error }) => {
            if (error) {
              console.error('Error fetching doctor profile on auth change:', error);
            } else {
              setDoctor({ ...data, email: session.user.email, wilaya: data.wilaya });
            }
          });
      } else {
        setDoctor(null);
      }
      setLoading(false);
    });

    setData();

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  const updateDoctor = async (updatedProfile: Partial<Doctor>) => {
    if (!user) throw new Error("No user is logged in.");

    const { data, error } = await supabase
      .from('doctors')
      .update(updatedProfile)
      .eq('id', user.id)
      .select('*, specialty:specialties(id, name)')
      .single();

    if (error) {
      console.error('Error updating doctor profile:', error);
      throw error;
    }

    if (data) {
      setDoctor({ ...data, email: user.email, wilaya: data.wilaya, image_url: data.image_url });
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setDoctor(null);
    setUser(null);
    setSession(null);
  };

  const value = {
    session,
    user,
    doctor,
    loading,
    updateDoctor,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
