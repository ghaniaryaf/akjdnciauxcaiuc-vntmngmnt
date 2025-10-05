// api/user.ts
import api from "./index";

export async function getProfile() {
  const token = localStorage.getItem("token");
  const res = await api.get("/auth/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
}

export async function getUserTransactions() {
  const token = localStorage.getItem("token");
  const res = await api.get("/transactions/user", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
}