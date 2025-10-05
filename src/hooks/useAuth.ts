export function useAuth() {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const isLoggedIn = !!token;
  return { isLoggedIn, token };
  
}