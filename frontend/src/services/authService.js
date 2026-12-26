import api from "./api.js";

// Mengirim email dan password ke Laravel
export const loginAdmin = async (email, password) => {
  const response = await api.post("/login", {
    email: email,
    password: password,
  });

  return response.data;
};
