<template>
  <div class="auth-card">
    <ErrorMessage v-if="error" :message="error" />

    <form @submit.prevent="handleAuth">
      <div class="form-group">
        <label for="email">Email:</label>
        <input
          type="email"
          id="email"
          v-model="email"
          required
          placeholder="seu@email.com"
        />
      </div>

      <div class="form-group">
        <label for="password">Senha:</label>
        <input
          type="password"
          id="password"
          v-model="password"
          required
          placeholder="Sua senha"
        />
      </div>

      <button type="submit" class="btn" :disabled="loading">
        <i class="fas fa-spinner fa-spin" v-if="loading"></i>
        {{ loading ? "Processando..." : isLogin ? "Entrar" : "Registrar" }}
      </button>

      <button
        type="button"
        class="btn btn-secondary"
        @click="isLogin = !isLogin"
      >
        {{ isLogin ? "Criar conta" : "Já tenho conta" }}
      </button>
    </form>
  </div>
</template>

<script>
import ErrorMessage from "../common/ErrorMessage.vue";
import { useAuth } from "../../composables/useAuth";

export default {
  name: "AuthForm",
  components: { ErrorMessage },
  emits: ["auth-success", "auth-error"],
  setup(props, { emit }) {
    const { login, register } = useAuth();

    return {
      login,
      register,
      emit,
    };
  },
  data() {
    return {
      email: "",
      password: "",
      isLogin: true,
      loading: false,
      error: "",
    };
  },
  methods: {
    async handleAuth() {
      this.loading = true;
      this.error = "";

      try {
        if (this.isLogin) {
          await this.login(this.email, this.password);
          this.emit("auth-success");
        } else {
          await this.register(this.email, this.password);
          this.error = "Verifique seu email para confirmar a conta!";
        }
      } catch (error) {
        this.error = error.message;
        this.emit("auth-error", error.message);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.auth-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: clamp(12px, 3vw, 20px);
  padding: clamp(20px, 5vw, 40px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 100%;
}
</style>
