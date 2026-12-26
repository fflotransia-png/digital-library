import { loginAdmin } from "../services/authService.js";

export default {
  name: "LoginView",

  data() {
    return {
      email: "",
      password: "",
      loading: false,
      error: "",
    };
  },

  methods: {
    async login() {
      this.loading = true;
      this.error = "";

      try {
        const response = await loginAdmin(this.email, this.password);

        // Simpan token untuk autentikasi berikutnya
        localStorage.setItem("token", response.token);

        // Simpan informasi admin
        localStorage.setItem("admin", JSON.stringify(response.admin));

        // Masuk ke Dashboard
        this.$router.push("/dashboard");
      } catch (error) {
        console.error("Login gagal:", error);

        this.error =
          error.response?.data?.message ||
          "Login gagal. Periksa email dan password.";
      } finally {
        this.loading = false;
      }
    },
  },

  template: `
    <div class="login-container">

      <div class="login-card">

        <h1>Perpustakaan Digital</h1>

        <p class="subtitle">
          Silakan login sebagai Admin
        </p>

        <form @submit.prevent="login">

          <div class="form-group">
            <label>Email</label>

            <input
              type="email"
              v-model="email"
              placeholder="Masukkan email"
              required
            >
          </div>

          <div class="form-group">
            <label>Password</label>

            <input
              type="password"
              v-model="password"
              placeholder="Masukkan password"
              required
            >
          </div>

          <p v-if="error" class="error-message">
            {{ error }}
          </p>

          <button type="submit" :disabled="loading">
            {{ loading ? "Memproses..." : "Login" }}
          </button>

        </form>

        <p class="login-info">
          Sistem Informasi Perpustakaan Digital
        </p>

      </div>

    </div>
  `,
};
