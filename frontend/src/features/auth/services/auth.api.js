import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

// 🔥 optional: log base URL once
console.log("API URL:", API);

// 🔥 interceptor (error handling improve)
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    console.log("API ERROR:", err.response?.data || err.message);
    return Promise.reject(err);
  }
);

// ✅ retry helper (for Render sleep)
const retryRequest = async (fn, retries = 2) => {
  try {
    return await fn();
  } catch (err) {
    if (retries > 0) {
      console.log("Retrying request...");
      return retryRequest(fn, retries - 1);
    }
    throw err;
  }
};

// ================== AUTH ==================

export async function registerUser({ username, password, email }) {
  try {
    const res = await retryRequest(() =>
      api.post("/api/auth/register", { username, password, email })
    );

    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data || "Register failed" };
  }
}

export async function loginUser({ email, password }) {
  try {
    const res = await retryRequest(() =>
      api.post("/api/auth/login", { email, password })
    );

    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data || "Login failed" };
  }
}

export async function logoutUser() {
  try {
    const res = await api.get("/api/auth/logout");
    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data || "Logout failed" };
  }
}

export async function getme() {
  try {
    const res = await api.get("/api/auth/get-me");
    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data || "Fetch user failed" };
  }
}
