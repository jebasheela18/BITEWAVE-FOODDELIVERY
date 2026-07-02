import { supabase } from "../supabaseClient.js";
import { mockUsers } from "../data/mockData.js";

/**
 * Normalise a Supabase User object into the shape the rest of the app expects.
 * @param {import("@supabase/supabase-js").User} supabaseUser
 */
function normaliseUser(supabaseUser) {
  if (!supabaseUser) return null;
  return {
    id: supabaseUser.id,
    email: supabaseUser.email,
    name: supabaseUser.user_metadata?.name ?? supabaseUser.email,
    role: supabaseUser.user_metadata?.role ?? "customer",
    addresses: [],
    paymentMethods: [],
  };
}

// Helper to check if Supabase is active and reachable
async function isSupabaseConfigured() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("your-supabase-url")) {
    return false;
  }
  return true;
}

export const authService = {
  /**
   * Sign in with email + password via Supabase, falling back to mock users.
   */
  async login(email, password) {
    const isConfigured = await isSupabaseConfigured();
    if (isConfigured) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (!error && data?.user) {
          return normaliseUser(data.user);
        }
        // If it's a specific auth error other than network failure, we still check mock data
        // in case the user is trying to log in using the mock credentials.
      } catch (err) {
        console.warn("[authService] Supabase login error, attempting mock login:", err.message);
      }
    }

    // Check mock users fallback
    const matchedMock = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (matchedMock) {
      // Normalise mock user to match expected shape
      return {
        id: matchedMock.id,
        email: matchedMock.email,
        name: matchedMock.name,
        role: matchedMock.role,
        addresses: matchedMock.addresses || [],
        paymentMethods: matchedMock.paymentMethods || [],
      };
    }

    throw new Error("Invalid email or password");
  },

  /**
   * Create a new account via Supabase, with mock fallback.
   */
  async signup({ name, email, password }) {
    const isConfigured = await isSupabaseConfigured();
    if (isConfigured) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name },
          },
        });
        if (!error && data?.user) {
          return normaliseUser(data.user);
        }
        if (error) throw new Error(error.message);
      } catch (err) {
        console.warn("[authService] Supabase signup error, attempting mock signup:", err.message);
      }
    }

    // Mock signup fallback
    const userExists = mockUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (userExists) {
      throw new Error("User already exists");
    }

    const newMock = {
      id: "u_mock_" + Date.now(),
      name,
      email,
      password,
      role: "customer",
      addresses: [],
      paymentMethods: [],
    };
    mockUsers.push(newMock);
    return newMock;
  },

  /**
   * Sign out the current session.
   */
  async logout() {
    const isConfigured = await isSupabaseConfigured();
    if (isConfigured) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn("[authService] Supabase logout warning:", err.message);
      }
    }
  },

  /**
   * Return the currently active session user.
   */
  async getCurrentUser() {
    const isConfigured = await isSupabaseConfigured();
    if (isConfigured) {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) return normaliseUser(user);
      } catch {
        // Ignore and return null
      }
    }
    return null;
  },
};
