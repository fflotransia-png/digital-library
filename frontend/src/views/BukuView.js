import AppHeader from "../components/AppHeader.js";

import {
  getBuku,
  tambahBuku,
  editBuku,
  hapusBuku,
} from "../services/bukuService.js";

import { getAuthor } from "../services/authorService.js";
import { getPublisher } from "../services/publisherService.js";

export default {
  name: "BukuView",

  components: {
    AppHeader,
  },

  data() {
    return {
      buku: [],
      authors: [],
      publishers: [],

      loading: false,
      saving: false,
      error: "",
      success: "",

      showForm: false,
      editMode: false,
      selectedId: null,

      form: {
        title: "",
        isbn: "",
        category: "",
        stok: 0,
        publication_year: "",
        author_id: "",
        publisher_id: "",
      },
    };
  },

  methods: {
    async fetchBuku() {
      this.loading = true;
      this.error = "";

      try {
        const response = await getBuku();

        this.buku = Array.isArray(response)
          ? response
          : Array.isArray(response.data)
            ? response.data
            : [];
      } catch (error) {
        console.error("Gagal mengambil buku:", error);
        this.error = "Gagal mengambil data buku.";
      } finally {
        this.loading = false;
      }
    },

    async fetchPilihan() {
      try {
        const [authorResponse, publisherResponse] = await Promise.all([
          getAuthor(),
          getPublisher(),
        ]);

        this.authors = Array.isArray(authorResponse)
          ? authorResponse
          : (authorResponse.data ?? []);

        this.publishers = Array.isArray(publisherResponse)
          ? publisherResponse
          : (publisherResponse.data ?? []);
      } catch (error) {
        console.error("Gagal mengambil pilihan:", error);
        this.error = "Gagal mengambil data Author atau Publisher.";
      }
    },

    resetForm() {
      this.form = {
        title: "",
        isbn: "",
        category: "",
        stok: 0,
        publication_year: "",
        author_id: "",
        publisher_id: "",
      };

      this.selectedId = null;
      this.editMode = false;
      this.showForm = false;
      this.error = "";
      this.success = "";
    },

    bukaFormTambah() {
      this.resetForm();
      this.showForm = true;
    },

    async bukaFormEdit(item) {
      this.resetForm();

      this.form = {
        title: item.title ?? "",
        isbn: item.isbn ?? "",
        category: item.category ?? "",
        stok: item.stok ?? 0,
        publication_year: item.publication_year ?? "",
        author_id: item.author_id ?? "",
        publisher_id: item.publisher_id ?? "",
      };

      this.selectedId = item.id;
      this.editMode = true;
      this.showForm = true;
    },

    async simpanBuku() {
      this.saving = true;
      this.error = "";
      this.success = "";

      const data = {
        title: this.form.title,
        isbn: this.form.isbn,
        category: this.form.category || null,
        stok: Number(this.form.stok),
        publication_year: this.form.publication_year
          ? Number(this.form.publication_year)
          : null,
        author_id: Number(this.form.author_id),
        publisher_id: Number(this.form.publisher_id),
      };

      try {
        if (this.editMode) {
          await editBuku(this.selectedId, data);
          this.success = "Data buku berhasil diperbarui.";
        } else {
          await tambahBuku(data);
          this.success = "Buku berhasil ditambahkan.";
        }

        await this.fetchBuku();
        this.resetForm();
        this.success = this.editMode
          ? "Data buku berhasil diperbarui."
          : "Buku berhasil ditambahkan.";
      } catch (error) {
        console.error("Gagal menyimpan buku:", error);

        this.error =
          error.response?.data?.message ||
          "Gagal menyimpan data buku. Periksa kembali isian.";
      } finally {
        this.saving = false;
      }
    },

    async konfirmasiHapus(id) {
      const yakin = window.confirm(
        "Apakah kamu yakin ingin menghapus buku ini?",
      );

      if (!yakin) return;

      try {
        await hapusBuku(id);

        this.success = "Data buku berhasil dihapus.";
        await this.fetchBuku();
      } catch (error) {
        console.error("Gagal menghapus buku:", error);

        this.error =
          error.response?.data?.message || "Gagal menghapus data buku.";
      }
    },
  },

  async mounted() {
    await Promise.all([this.fetchBuku(), this.fetchPilihan()]);
  },

  template: `
    <div class="dashboard-page">

      <AppHeader />

      <main class="content">

        <h1>Data Buku</h1>

        <p class="welcome">
          Halaman pengelolaan data buku perpustakaan.
        </p>

        <section class="panel">

          <div class="section-header">

            <h2>Daftar Buku</h2>

            <div>
              <button
                class="btn-primary"
                @click="bukaFormTambah"
              >
                + Tambah Buku
              </button>

              <button
                class="btn-cancel"
                @click="fetchBuku"
                :disabled="loading"
              >
                Refresh Data
              </button>
            </div>

          </div>

          <p v-if="error" class="form-error">
            {{ error }}
          </p>

          <p v-if="success" class="form-success">
            {{ success }}
          </p>

          <!-- FORM TAMBAH DAN EDIT -->

          <div v-if="showForm" class="book-form">

            <h2>
              {{ editMode ? "Edit Buku" : "Tambah Buku" }}
            </h2>

            <form @submit.prevent="simpanBuku">

              <div class="form-group">
                <label>Judul Buku</label>
                <input
                  type="text"
                  v-model="form.title"
                  placeholder="Masukkan judul buku"
                  required
                >
              </div>

              <div class="form-group">
                <label>ISBN</label>
                <input
                  type="text"
                  v-model="form.isbn"
                  placeholder="Masukkan ISBN"
                  required
                >
              </div>

              <div class="form-group">
                <label>Kategori</label>
                <input
                  type="text"
                  v-model="form.category"
                  placeholder="Contoh: Fiksi"
                >
              </div>

              <div class="form-group">
                <label>Stok</label>
                <input
                  type="number"
                  v-model.number="form.stok"
                  min="0"
                  required
                >
              </div>

              <div class="form-group">
                <label>Tahun Terbit</label>
                <input
                  type="number"
                  v-model="form.publication_year"
                  placeholder="Contoh: 2025"
                >
              </div>

              <div class="form-group">
                <label>Author</label>
                <select v-model="form.author_id" required>
                  <option value="">Pilih Author</option>

                  <option
                    v-for="author in authors"
                    :key="author.id"
                    :value="author.id"
                  >
                    {{ author.name }}
                  </option>
                </select>
              </div>

              <div class="form-group">
                <label>Publisher</label>
                <select v-model="form.publisher_id" required>
                  <option value="">Pilih Publisher</option>

                  <option
                    v-for="publisher in publishers"
                    :key="publisher.id"
                    :value="publisher.id"
                  >
                    {{ publisher.name }}
                  </option>
                </select>
              </div>

              <p v-if="error" class="form-error">
                {{ error }}
              </p>

              <div class="form-actions">

                <button
                  type="submit"
                  class="btn-primary"
                  :disabled="saving"
                >
                  {{ saving ? "Menyimpan..." : "Simpan" }}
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

          <!-- TABEL BUKU -->

          <p v-if="loading">
            Sedang mengambil data buku...
          </p>

          <p v-else-if="buku.length === 0">
            Belum ada data buku.
          </p>

          <div v-else style="overflow-x: auto;">

            <table class="data-table">

              <thead>
                <tr>
                  <th>No</th>
                  <th>Judul Buku</th>
                  <th>ISBN</th>
                  <th>Stok</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>

                <tr
                  v-for="(item, index) in buku"
                  :key="item.id"
                >
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.title ?? "-" }}</td>
                  <td>{{ item.isbn ?? "-" }}</td>
                  <td>{{ item.stok ?? "-" }}</td>

                  <td class="action-cell">

                    <button
                      class="btn-edit"
                      @click="bukaFormEdit(item)"
                    >
                      Edit
                    </button>

                    <button
                      class="btn-delete"
                      @click="konfirmasiHapus(item.id)"
                    >
                      Hapus
                    </button>

                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </div>
  `,
};
