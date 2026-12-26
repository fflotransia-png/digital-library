import AppHeader from "../components/AppHeader.js";

import {
  getPublisher,
  tambahPublisher,
  editPublisher,
  hapusPublisher,
} from "../services/publisherService.js";

export default {
  name: "PublisherView",

  components: {
    AppHeader,
  },

  data() {
    return {
      publishers: [],
      loading: false,
      error: "",
      success: "",

      showForm: false,
      editMode: false,
      selectedId: null,

      form: {
        name: "",
        address: "",
      },
    };
  },

  methods: {
    // Mengambil semua data publisher
    async fetchPublisher() {
      this.loading = true;
      this.error = "";

      try {
        const response = await getPublisher();

        this.publishers = Array.isArray(response)
          ? response
          : Array.isArray(response.data)
            ? response.data
            : [];
      } catch (error) {
        console.error(error);
        this.error = "Gagal mengambil data publisher.";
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
        address: item.address || "",
      };

      this.selectedId = item.id;
      this.editMode = true;
      this.showForm = true;
      this.error = "";
      this.success = "";
    },

    // Menyimpan data publisher
    async simpanPublisher() {
      this.error = "";
      this.success = "";

      try {
        const wasEdit = this.editMode;

        if (wasEdit) {
          await editPublisher(this.selectedId, this.form);
          this.success = "Data publisher berhasil diperbarui.";
        } else {
          await tambahPublisher(this.form);
          this.success = "Publisher berhasil ditambahkan.";
        }

        this.resetForm();
        await this.fetchPublisher();
      } catch (error) {
        console.error(error);

        if (error.response?.data?.errors) {
          const errors = error.response.data.errors;
          this.error = Object.values(errors).flat().join(" ");
        } else {
          this.error =
            error.response?.data?.message || "Gagal menyimpan data publisher.";
        }
      }
    },

    // Menghapus data publisher
    async hapusData(id) {
      const yakin = confirm("Apakah kamu yakin ingin menghapus publisher ini?");

      if (!yakin) return;

      this.error = "";
      this.success = "";

      try {
        await hapusPublisher(id);
        this.success = "Data publisher berhasil dihapus.";
        await this.fetchPublisher();
      } catch (error) {
        console.error(error);
        this.error =
          error.response?.data?.message || "Gagal menghapus data publisher.";
      }
    },

    // Mengosongkan form
    resetForm() {
      this.form = {
        name: "",
        address: "",
      };

      this.selectedId = null;
      this.showForm = false;
      this.editMode = false;
    },
  },

  mounted() {
    this.fetchPublisher();
  },

  template: `
    <div class="dashboard-page">

      <AppHeader />

      <main class="content">

        <h1>Data Publisher</h1>

        <p class="welcome">
          Kelola data penerbit buku perpustakaan.
        </p>

        <section class="panel">

          <div class="section-header">
            <h2>Daftar Publisher</h2>

            <button
              class="btn-primary"
              @click="bukaFormTambah"
            >
              + Tambah Publisher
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
              {{ editMode ? "Edit Data Publisher" : "Tambah Publisher Baru" }}
            </h2>

            <form @submit.prevent="simpanPublisher">

              <div class="form-group">
                <label>Nama Publisher</label>
                <input
                  type="text"
                  v-model="form.name"
                  placeholder="Masukkan nama publisher"
                  required
                />
              </div>

              <div class="form-group">
                <label>Alamat Publisher</label>
                <textarea
                  v-model="form.address"
                  placeholder="Masukkan alamat publisher"
                  rows="3"
                ></textarea>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary">
                  {{ editMode ? "Simpan Perubahan" : "Tambah Publisher" }}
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
            Sedang mengambil data publisher...
          </p>

          <!-- Jika data kosong -->
          <p v-else-if="publishers.length === 0">
            Belum ada data publisher.
          </p>

          <!-- Tabel Publisher -->
          <table v-else class="data-table">

            <thead>
              <tr>
                <th>No</th>
                <th>Nama Publisher</th>
                <th>Alamat Publisher</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="(item, index) in publishers"
                :key="item.id"
              >
                <td>{{ index + 1 }}</td>
                <td>{{ item.name || "-" }}</td>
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
