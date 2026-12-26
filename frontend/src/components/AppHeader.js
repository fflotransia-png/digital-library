import api from "../services/api.js";

export default {
  name: "AppHeader",

  methods: {
    async logout() {
      try {
        await api.post("/logout");
      } catch (error) {
        console.error("Logout API gagal:", error);
      } finally {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");

        this.$router.push("/login");
      }
    },
  },

  template: `
    <header class="app-header">

      <div class="brand">
        <h2>Perpustakaan Digital</h2>
        <span>Admin Panel</span>
      </div>

      <nav class="navigation">

        <router-link to="/dashboard">
          Dashboard
        </router-link>

        <router-link to="/buku">
          Data Buku
        </router-link>

        <router-link to="/anggota">
          Data Anggota
        </router-link>

        <router-link to="/author">
          Data Author
        </router-link>

        <router-link to="/publisher">
          Data Publisher
        </router-link>

        <router-link to="/peminjaman">
          Data Peminjaman
        </router-link>

        <a href="#" @click.prevent="logout">
          Logout
        </a>

      </nav>

    </header>
  `,
};
