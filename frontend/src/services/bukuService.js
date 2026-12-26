import api from "./api.js";

// Mengambil semua data buku
export const getBuku = async () => {
  const response = await api.get("/books");
  return response.data;
};

// Mengambil detail satu buku
export const getDetailBuku = async (id) => {
  const response = await api.get(`/books/${id}`);
  return response.data;
};

// Menambahkan buku baru
export const tambahBuku = async (data) => {
  const response = await api.post("/books", data);
  return response.data;
};

// Mengedit data buku
export const editBuku = async (id, data) => {
  const response = await api.put(`/books/${id}`, data);
  return response.data;
};

// Menghapus buku
export const hapusBuku = async (id) => {
  const response = await api.delete(`/books/${id}`);
  return response.data;
};
