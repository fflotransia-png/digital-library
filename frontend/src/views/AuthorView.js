import AppHeader from "../components/AppHeader.js";

import {
  getAuthor,
  tambahAuthor,
  editAuthor,
  hapusAuthor,
} from "../services/authorService.js";

export default {
  name: "AuthorView",

  components: {
    AppHeader,
  },

  data() {
    return {
      authors: [],
      loading: false,
      error: "",
      success: "",

      showForm: false,
      editMode: false,
      selectedId: null,

      form: {
        name: "",
        birth_date: "",
        bio: "",
      },
    };
  },

  methods: {
    // Mengambil semua data author
    async fetchAuthor() {
      this.loading = true;
      this.error = "";

      try {
        const response = await getAuthor();

        this.authors = Array.isArray(response)
          ? response
          : Array.isArray(response.data)
            ? response.data
            : [];
      } catch (error) {
        console.error(error);
        this.error = "Gagal mengambil data author.";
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
        birth_date: item.birth_date ? item.birth_date.substring(0, 10) : "",
        bio: item.bio || "",
      };

      this.selectedId = item.id;
      this.editMode = true;
      this.showForm = true;
      this.error = "";
      this.success = "";
    },

    // Menyimpan data author
    async simpanAuthor() {
      this.error = "";
      this.success = "";

      try {
        const wasEdit = this.editMode;

        const data = {
          name: this.form.name,
          birth_date: this.form.birth_date || null,
          bio: this.form.bio,
        };

        if (wasEdit) {
          await editAuthor(this.selectedId, data);
          this.success = "Data author berhasil diperbarui.";
        } else {
          await tambahAuthor(data);
          this.success = "Author berhasil ditambahkan.";
        }

        this.resetForm();
        await this.fetchAuthor();
      } catch (error) {
        console.error(error);

        if (error.response?.data?.errors) {
          const errors = error.response.data.errors;
          this.error = Object.values(errors).flat().join(" ");
        } else {
          this.error =
            error.response?.data?.message || "Gagal menyimpan data author.";
        }
      }
    },

    // Menghapus data author
    async hapusData(id) {
      const yakin = confirm("Apakah kamu yakin ingin menghapus author ini?");

      if (!yakin) return;

      this.error = "";
      this.success = "";

      try {
        await hapusAuthor(id);
        this.success = "Data author berhasil dihapus.";
        await this.fetchAuthor();
      } catch (error) {
        console.error(error);
        this.error =
          error.response?.data?.message || "Gagal menghapus data author.";
      }
    },

    // Mengosongkan form
    resetForm() {
      this.form = {
        name: "",
        birth_date: "",
        bio: "",
      };

      this.selectedId = null;
      this.showForm = false;
      this.editMode = false;
    },
  },

  mounted() {
    this.fetchAuthor();
  },

  template: `
    <div class="dashboard-page">

      <AppHeader />

      <main class="content">

        <h1>Data Author</h1>

        <p class="welcome">
          Kelola data penulis buku perpustakaan.
        </p>

        <section class="panel">

          <div class="section-header">
            <h2>Daftar Author</h2>

            <button
              class="btn-primary"
              @click="bukaFormTambah"
            >
              + Tambah Author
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
              {{ editMode ? "Edit Data Author" : "Tambah Author Baru" }}
            </h2>

            <form @submit.prevent="simpanAuthor">

              <div class="form-group">
                <label>Nama Author</label>
                <input
                  type="text"
                  v-model="form.name"
                  placeholder="Masukkan nama author"
                  required
                />
              </div>

              <div class="form-group">
                <label>Tanggal Lahir</label>
                <input
                  type="date"
                  v-model="form.birth_date"
                />
              </div>

              <div class="form-group">
                <label>Biografi</label>
                <textarea
                  v-model="form.bio"
                  placeholder="Masukkan biografi author"
                  rows="3"
                ></textarea>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary">
                  {{ editMode ? "Simpan Perubahan" : "Tambah Author" }}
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
            Sedang mengambil data author...
          </p>

          <!-- Jika data kosong -->
          <p v-else-if="authors.length === 0">
            Belum ada data author.
          </p>

          <!-- Tabel Author -->
          <table v-else class="data-table">

            <thead>
              <tr>
                <th>No</th>
                <th>Nama Author</th>
                <th>Tanggal Lahir</th>
                <th>Biografi</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="(item, index) in authors"
                :key="item.id"
              >
                <td>{{ index + 1 }}</td>
                <td>{{ item.name || "-" }}</td>
                <td>{{ item.birth_date || "-" }}</td>
                <td>{{ item.bio || "-" }}</td>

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
