import AppHeader from "../components/AppHeader.js";

import {
  getLoan,
  tambahLoan,
  editLoan,
  hapusLoan,
} from "../services/loanService.js";

import { getAnggota } from "../services/anggotaService.js";
import { getBuku } from "../services/bukuService.js";

export default {
  name: "PeminjamanView",

  components: {
    AppHeader,
  },

  data() {
    return {
      peminjaman: [],
      anggota: [],
      buku: [],

      loading: false,
      saving: false,
      error: "",
      success: "",

      showForm: false,
      editMode: false,
      selectedId: null,

      form: {
        member_id: "",
        book_id: "",
        loan_date: "",
        return_date: "",
      },
    };
  },

  methods: {
    async fetchPeminjaman() {
      this.loading = true;
      this.error = "";

      try {
        const response = await getLoan();

        this.peminjaman = Array.isArray(response)
          ? response
          : (response.data ?? []);
      } catch (error) {
        console.error("Gagal mengambil peminjaman:", error);
        this.error = "Gagal mengambil data peminjaman.";
      } finally {
        this.loading = false;
      }
    },

    async fetchPilihan() {
      try {
        const [anggotaResponse, bukuResponse] = await Promise.all([
          getAnggota(),
          getBuku(),
        ]);

        this.anggota = Array.isArray(anggotaResponse)
          ? anggotaResponse
          : (anggotaResponse.data ?? []);

        this.buku = Array.isArray(bukuResponse)
          ? bukuResponse
          : (bukuResponse.data ?? []);
      } catch (error) {
        console.error("Gagal mengambil pilihan:", error);
        this.error = "Gagal mengambil data anggota atau buku.";
      }
    },

    resetForm() {
      this.form = {
        member_id: "",
        book_id: "",
        loan_date: "",
        return_date: "",
      };

      this.selectedId = null;
      this.editMode = false;
      this.showForm = false;
      this.error = "";
    },

    bukaFormTambah() {
      this.resetForm();
      this.showForm = true;
    },

    bukaFormEdit(item) {
      this.resetForm();

      this.form = {
        member_id: String(item.member_id),
        book_id: String(item.book_id),
        loan_date: item.loan_date,
        return_date: item.return_date ?? "",
      };

      this.selectedId = item.id;
      this.editMode = true;
      this.showForm = true;
    },

    async simpanPeminjaman() {
      this.saving = true;
      this.error = "";
      this.success = "";

      const data = {
        member_id: Number(this.form.member_id),
        book_id: Number(this.form.book_id),
        loan_date: this.form.loan_date,
        return_date: this.form.return_date || null,
      };

      try {
        if (this.editMode) {
          await editLoan(this.selectedId, data);
          this.success = "Data peminjaman berhasil diperbarui.";
        } else {
          await tambahLoan(data);
          this.success = "Data peminjaman berhasil ditambahkan.";
        }

        this.resetForm();

        await Promise.all([this.fetchPeminjaman(), this.fetchPilihan()]);

        this.success = "Data peminjaman berhasil disimpan.";
      } catch (error) {
        console.error("Gagal menyimpan peminjaman:", error);

        this.error =
          error.response?.data?.message ||
          "Gagal menyimpan data peminjaman. Periksa kembali isian.";
      } finally {
        this.saving = false;
      }
    },

    async konfirmasiHapus(id) {
      const yakin = window.confirm(
        "Apakah kamu yakin ingin menghapus data peminjaman ini?",
      );

      if (!yakin) return;

      try {
        await hapusLoan(id);

        this.success = "Data peminjaman berhasil dihapus.";

        await Promise.all([this.fetchPeminjaman(), this.fetchPilihan()]);
      } catch (error) {
        console.error("Gagal menghapus peminjaman:", error);

        this.error =
          error.response?.data?.message || "Gagal menghapus data peminjaman.";
      }
    },
  },

  async mounted() {
    await Promise.all([this.fetchPeminjaman(), this.fetchPilihan()]);
  },

  template: `
    <div class="dashboard-page">

      <AppHeader />

      <main class="content">

        <h1>Data Peminjaman</h1>

        <p class="welcome">
          Halaman pengelolaan data peminjaman buku perpustakaan.
        </p>

        <section class="panel">

          <div class="section-header">

            <h2>Daftar Peminjaman</h2>

            <div>
              <button
                class="btn-primary"
                @click="bukaFormTambah"
              >
                + Tambah Peminjaman
              </button>

              <button
                class="btn-cancel"
                @click="fetchPeminjaman"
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

          <div v-if="showForm" class="book-form">

            <h2>
              {{ editMode ? "Edit Peminjaman" : "Tambah Peminjaman" }}
            </h2>

            <form @submit.prevent="simpanPeminjaman">

              <div class="form-group">
                <label>Nama Anggota</label>

                <select v-model="form.member_id" required>
                  <option value="">Pilih Anggota</option>

                  <option
                    v-for="item in anggota"
                    :key="item.id"
                    :value="item.id"
                  >
                    {{ item.name }}
                  </option>
                </select>
              </div>

              <div class="form-group">
                <label>Judul Buku</label>

                <select v-model="form.book_id" required>
                  <option value="">Pilih Buku</option>

                  <option
                    v-for="item in buku"
                    :key="item.id"
                    :value="item.id"
                    :disabled="!editMode && item.stok < 1"
                  >
                    {{ item.title }} (Stok: {{ item.stok }})
                  </option>
                </select>
              </div>

              <div class="form-group">
                <label>Tanggal Pinjam</label>

                <input
                  type="date"
                  v-model="form.loan_date"
                  required
                >
              </div>

              <div class="form-group">
                <label>Tanggal Kembali</label>

                <input
                  type="date"
                  v-model="form.return_date"
                  :min="form.loan_date"
                >

                <small>
                  Kosongkan jika buku masih dipinjam.
                  Isi tanggal jika buku sudah dikembalikan.
                </small>
              </div>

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

          <p v-if="loading">
            Sedang mengambil data peminjaman...
          </p>

          <p v-else-if="peminjaman.length === 0">
            Belum ada data peminjaman.
          </p>

          <div v-else style="overflow-x: auto;">

            <table class="data-table">

              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama Anggota</th>
                  <th>Judul Buku</th>
                  <th>Tanggal Pinjam</th>
                  <th>Tanggal Kembali</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>

                <tr
                  v-for="(item, index) in peminjaman"
                  :key="item.id"
                >
                  <td>{{ index + 1 }}</td>

                  <td>{{ item.member?.name ?? "-" }}</td>

                  <td>{{ item.book?.title ?? "-" }}</td>

                  <td>{{ item.loan_date }}</td>

                  <td>
                    {{ item.return_date ?? "Belum dikembalikan" }}
                  </td>

                  <td>
                    {{ item.return_date ? "Dikembalikan" : "Dipinjam" }}
                  </td>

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
