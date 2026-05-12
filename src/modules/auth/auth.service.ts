import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import { AuthUser, SignInPayload, SignUpPayload } from "@/modules/auth/auth.types";

const mockUser: AuthUser = {
  id: "demo-user",
  email: "demo@pulse.finance",
  fullName: "Andre",
};

function mapUser(session: Session | null): AuthUser | null {
  if (!session?.user.email) return null;

  return {
    id: session.user.id,
    email: session.user.email,
    fullName:
      (session.user.user_metadata.full_name as string | undefined) ??
      (session.user.user_metadata.name as string | undefined) ??
      "User",
  };
}

export const authService = {
  async getSession() {
    if (!supabase) {
      return { session: null, user: null as AuthUser | null, isDemoMode: true };
    }

    const { data } = await supabase.auth.getSession();
    return { session: data.session, user: mapUser(data.session), isDemoMode: false };
  },

  async signIn(payload: SignInPayload) {
    if (!supabase) {
      return {
        session: null,
        user: { ...mockUser, email: payload.email || mockUser.email },
        isDemoMode: true,
      };
    }

    const { data, error } = await supabase.auth.signInWithPassword(payload);
    if (error) throw error;

    return { session: data.session, user: mapUser(data.session), isDemoMode: false };
  },

  async signUp(payload: SignUpPayload) {
    if (!supabase) {
      return {
        session: null,
        user: { ...mockUser, email: payload.email, fullName: payload.fullName },
        isDemoMode: true,
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          full_name: payload.fullName,
        },
      },
    });

    if (error) throw error;

    return { session: data.session, user: mapUser(data.session), isDemoMode: false };
  },

  async signOut() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  onAuthStateChange(callback: (session: Session | null) => void) {
    if (!supabase) {
      return { data: { subscription: { unsubscribe: () => undefined } } };
    }

    return supabase.auth.onAuthStateChange((_event, session) => callback(session));
  },
};
