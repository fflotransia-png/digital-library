import AppHeader from "../components/AppHeader.js";
import { getBuku } from "../services/bukuService.js";
import { getAnggota } from "../services/anggotaService.js";

export default {
  name: "DashboardView",

  components: {
    AppHeader,
  },

  data() {
    return {
      totalBuku: 0,
      totalAnggota: 0,
      totalPeminjaman: 24,
      totalPengembalian: 15,
      loading: false,
      error: "",
    };
  },

  methods: {
    async fetchDashboard() {
      this.loading = true;
      this.error = "";

      try {
        const [dataBuku, dataAnggota] = await Promise.all([
          getBuku(),
          getAnggota(),
        ]);

        this.totalBuku = Array.isArray(dataBuku)
          ? dataBuku.length
          : Array.isArray(dataBuku.data)
            ? dataBuku.data.length
            : 0;

        this.totalAnggota = Array.isArray(dataAnggota)
          ? dataAnggota.length
          : Array.isArray(dataAnggota.data)
            ? dataAnggota.data.length
            : 0;
      } catch (error) {
        console.error("Gagal mengambil data dashboard:", error);
        this.error = "Gagal mengambil data dari database Laravel.";
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.fetchDashboard();
  },

  template: `
    <div class="dashboard-page">

      <AppHeader />

      <main class="content">

        <h1>Dashboard Admin</h1>

        <p class="welcome">
          Selamat datang di Aplikasi Perpustakaan Digital.
        </p>

        <p v-if="loading">
          Sedang mengambil data dari database...
        </p>

        <p v-if="error" class="error-message">
          {{ error }}
        </p>

        <div class="stat-grid">

          <div class="stat-card">
            <h3>Total Buku</h3>
            <h2>{{ totalBuku }}</h2>
          </div>

          <div class="stat-card">
            <h3>Total Anggota</h3>
            <h2>{{ totalAnggota }}</h2>
          </div>

          <div class="stat-card">
            <h3>Peminjaman</h3>
            <h2>{{ totalPeminjaman }}</h2>
          </div>

          <div class="stat-card">
            <h3>Pengembalian</h3>
            <h2>{{ totalPengembalian }}</h2>
          </div>

        </div>

        <section class="panel">

          <h2>Informasi Aplikasi</h2>

          <p>
            Sistem Informasi Perpustakaan Digital berbasis Web.
          </p>

          <p>
            Frontend menggunakan Vue.js 3
            dan Backend menggunakan Laravel.
          </p>

        </section>

      </main>

    </div>
  `,
};
