import api from "./api.js";

// Mengambil semua data anggota
export const getAnggota = async () => {
  const response = await api.get("/members");
  return response.data;
};

// Mengambil detail satu anggota
export const getDetailAnggota = async (id) => {
  const response = await api.get(`/members/${id}`);
  return response.data;
};

// Menambahkan anggota baru
export const tambahAnggota = async (data) => {
  const response = await api.post("/members", data);
  return response.data;
};

// Mengedit data anggota
export const editAnggota = async (id, data) => {
  const response = await api.put(`/members/${id}`, data);
  return response.data;
};

// Menghapus anggota
export const hapusAnggota = async (id) => {
  const response = await api.delete(`/members/${id}`);
  return response.data;
};
