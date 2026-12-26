import api from "./api.js";

// Mengambil semua data peminjaman
export const getPeminjaman = async () => {
  const response = await api.get("/loans");
  return response.data;
};

// Mengambil detail satu peminjaman
export const getDetailPeminjaman = async (id) => {
  const response = await api.get(`/loans/${id}`);
  return response.data;
};

// Menambahkan peminjaman baru
export const tambahPeminjaman = async (data) => {
  const response = await api.post("/loans", data);
  return response.data;
};

// Mengedit data peminjaman
export const editPeminjaman = async (id, data) => {
  const response = await api.put(`/loans/${id}`, data);
  return response.data;
};

// Menghapus peminjaman
export const hapusPeminjaman = async (id) => {
  const response = await api.delete(`/loans/${id}`);
  return response.data;
};
