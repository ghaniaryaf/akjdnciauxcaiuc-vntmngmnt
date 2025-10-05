import api from ".";

export async function createTransaction(payload: { ticketId: string; quantity: number }) {
  const token = localStorage.getItem("token");
  const res = await api.post("/transactions", payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
}

export const uploadPaymentProof = (transactionId: string, file: FormData) =>
  api.post(`/transactions/${transactionId}/payment-proof`, file, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const confirmTransaction = (transactionId: string) =>
  api.post(`/transactions/${transactionId}/confirm`);

export const getEventTransactions = (eventId: string) =>
  api.get(`/transactions/event/${eventId}`);