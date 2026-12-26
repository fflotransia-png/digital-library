import api from "./api.js";

// Mengambil semua data peminjaman
export const getLoan = async () => {
  const response = await api.get("/loans");
  return response.data;
};

// Mengambil detail peminjaman
export const getDetailLoan = async (id) => {
  const response = await api.get(`/loans/${id}`);
  return response.data;
};

// Menambahkan peminjaman
export const tambahLoan = async (data) => {
  const response = await api.post("/loans", data);
  return response.data;
};

// Mengubah peminjaman
export const editLoan = async (id, data) => {
  const response = await api.put(`/loans/${id}`, data);
  return response.data;
};

// Menghapus peminjaman
export const hapusLoan = async (id) => {
  const response = await api.delete(`/loans/${id}`);
  return response.data;
};
