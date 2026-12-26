import AppHeader from "../components/AppHeader.js";

import {
  getAnggota,
  tambahAnggota,
  editAnggota,
  hapusAnggota,
} from "../services/anggotaService.js";

export default {
  name: "AnggotaView",

  components: {
    AppHeader,
  },

  data() {
    return {
      anggota: [],
      loading: false,
      error: "",
      success: "",

      showForm: false,
      editMode: false,
      selectedId: null,

      form: {
        name: "",
        email: "",
        phone: "",
        address: "",
      },
    };
  },

  methods: {
    // Mengambil semua data anggota
    async fetchAnggota() {
      this.loading = true;
      this.error = "";

      try {
        const response = await getAnggota();

        this.anggota = Array.isArray(response)
          ? response
          : Array.isArray(response.data)
            ? response.data
            : [];
      } catch (error) {
        console.error(error);
        this.error = "Gagal mengambil data anggota.";
      } finally {
        this.loading = false;
      }
    },

    // Membuka form tambah
    bukaFormTambah() {
      this.resetForm();
      this.showForm = true;
      this.editMode = false;
      this.success = "";
      this.error = "";
    },

    // Membuka form edit
    bukaFormEdit(item) {
      this.form = {
        name: item.name || "",
        email: item.email || "",
        phone: item.phone || "",
        address: item.address || "",
      };

      this.selectedId = item.id;
      this.editMode = true;
      this.showForm = true;
      this.error = "";
      this.success = "";
    },

    // Menyimpan data anggota
    async simpanAnggota() {
      this.error = "";
      this.success = "";

      try {
        const wasEdit = this.editMode;

        if (wasEdit) {
          await editAnggota(this.selectedId, this.form);
          this.success = "Data anggota berhasil diperbarui.";
        } else {
          await tambahAnggota(this.form);
          this.success = "Anggota berhasil ditambahkan.";
        }

        this.resetForm();
        await this.fetchAnggota();
      } catch (error) {
        console.error(error);

        if (error.response?.data?.errors) {
          const errors = error.response.data.errors;
          this.error = Object.values(errors).flat().join(" ");
        } else {
          this.error =
            error.response?.data?.message || "Gagal menyimpan data anggota.";
        }
      }
    },

    // Menghapus data anggota
    async hapusData(id) {
      const yakin = confirm("Apakah kamu yakin ingin menghapus anggota ini?");

      if (!yakin) return;

      this.error = "";
      this.success = "";

      try {
        await hapusAnggota(id);
        this.success = "Data anggota berhasil dihapus.";
        await this.fetchAnggota();
      } catch (error) {
        console.error(error);
        this.error = "Gagal menghapus data anggota.";
      }
    },

    // Mengosongkan form
    resetForm() {
      this.form = {
        name: "",
        email: "",
        phone: "",
        address: "",
      };

      this.selectedId = null;
      this.showForm = false;
      this.editMode = false;
    },
  },

  mounted() {
    this.fetchAnggota();
  },

  template: `
    <div class="dashboard-page">

      <AppHeader />

      <main class="content">

        <h1>Data Anggota</h1>

        <p class="welcome">
          Kelola data anggota perpustakaan.
        </p>

        <section class="panel">

          <div class="section-header">
            <h2>Daftar Anggota</h2>

            <button
              class="btn-primary"
              @click="bukaFormTambah"
            >
              + Tambah Anggota
            </button>
          </div>

          <!-- Pesan berhasil -->
          <p v-if="success" class="form-success">
            {{ success }}
          </p>

          <!-- Pesan error -->
          <p v-if="error" class="form-error">
            {{ error }}
          </p>

          <!-- Form Tambah dan Edit -->
          <div v-if="showForm" class="book-form">

            <h2>
              {{ editMode ? "Edit Data Anggota" : "Tambah Anggota Baru" }}
            </h2>

            <form @submit.prevent="simpanAnggota">

              <div class="form-group">
                <label>Nama Anggota</label>
                <input
                  type="text"
                  v-model="form.name"
                  placeholder="Masukkan nama anggota"
                  required
                />
              </div>

              <div class="form-group">
                <label>Email</label>
                <input
                  type="email"
                  v-model="form.email"
                  placeholder="Masukkan email"
                  required
                />
              </div>

              <div class="form-group">
                <label>Nomor Telepon</label>
                <input
                  type="text"
                  v-model="form.phone"
                  placeholder="Masukkan nomor telepon"
                  required
                />
              </div>

              <div class="form-group">
                <label>Alamat</label>
                <textarea
                  v-model="form.address"
                  placeholder="Masukkan alamat anggota"
                  rows="3"
                ></textarea>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary">
                  {{ editMode ? "Simpan Perubahan" : "Tambah Anggota" }}
                </button>

                <button
                  type="button"
                  class="btn-cancel"
                  @click="resetForm"
                >
                  Batal
                </button>
              </div>

            </form>

          </div>

          <!-- Loading -->
          <p v-if="loading">
            Sedang mengambil data anggota...
          </p>

          <!-- Tabel Anggota -->
          <p v-else-if="anggota.length === 0">
            Belum ada data anggota.
          </p>

          <table v-else class="data-table">

            <thead>
              <tr>
                <th>No</th>
                <th>Nama Anggota</th>
                <th>Email</th>
                <th>Nomor Telepon</th>
                <th>Alamat</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="(item, index) in anggota"
                :key="item.id"
              >
                <td>{{ index + 1 }}</td>
                <td>{{ item.name || "-" }}</td>
                <td>{{ item.email || "-" }}</td>
                <td>{{ item.phone || "-" }}</td>
                <td>{{ item.address || "-" }}</td>

                <td class="action-cell">

                  <button
                    class="btn-edit"
                    @click="bukaFormEdit(item)"
                  >
                    Edit
                  </button>

                  <button
                    class="btn-delete"
                    @click="hapusData(item.id)"
                  >
                    Hapus
                  </button>

                </td>
              </tr>
            </tbody>

          </table>

        </section>

      </main>

    </div>
  `,
};
