import api from "./api.js";

// Mengambil semua data author
export const getAuthor = async () => {
  const response = await api.get("/authors");
  return response.data;
};

// Mengambil detail satu author
export const getDetailAuthor = async (id) => {
  const response = await api.get(`/authors/${id}`);
  return response.data;
};

// Menambahkan author baru
export const tambahAuthor = async (data) => {
  const response = await api.post("/authors", data);
  return response.data;
};

// Mengedit data author
export const editAuthor = async (id, data) => {
  const response = await api.put(`/authors/${id}`, data);
  return response.data;
};

// Menghapus author
export const hapusAuthor = async (id) => {
  const response = await api.delete(`/authors/${id}`);
  return response.data;
};
