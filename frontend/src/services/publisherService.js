import api from "./api.js";

// Mengambil semua data publisher
export const getPublisher = async () => {
  const response = await api.get("/publishers");
  return response.data;
};

// Mengambil detail satu publisher
export const getDetailPublisher = async (id) => {
  const response = await api.get(`/publishers/${id}`);
  return response.data;
};

// Menambahkan publisher baru
export const tambahPublisher = async (data) => {
  const response = await api.post("/publishers", data);
  return response.data;
};

// Mengedit data publisher
export const editPublisher = async (id, data) => {
  const response = await api.put(`/publishers/${id}`, data);
  return response.data;
};

// Menghapus publisher
export const hapusPublisher = async (id) => {
  const response = await api.delete(`/publishers/${id}`);
  return response.data;
};
