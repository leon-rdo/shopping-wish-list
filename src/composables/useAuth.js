import { ref, onMounted } from "vue";
import { supabase } from "../utils/supabase";

export function useAuth() {
  const user = ref(null);

  onMounted(async () => {
    // Verifica usuário atual
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();
    user.value = currentUser;

    // Escuta mudanças de autenticação
    supabase.auth.onAuthStateChange((event, session) => {
      user.value = session?.user || null;
    });
  });

  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  };

  const register = async (email, password) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return {
    user,
    login,
    register,
    signOut,
  };
}
