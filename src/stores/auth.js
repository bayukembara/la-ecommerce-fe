import { defineStore } from "pinia";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null,
  }),
  actions: {
    async login(email, password) {
      const res = await axios.post("/login", {
        email,
        password,
      });
      this.token = res.data.token;
      localStorage.setItem("token", this.token);
    },
    async register(name, email, password) {
      const res = await axios.post("/register", {
        name,
        email,
        password,
      });
      this.token = res.data.token;
      localStorage.setItem("token", this.token);
    },
    async getUser() {
      console.log("Sending token:", this.token);
      const res = await axios.get("/me", {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });
      this.user = res.data;
    },
    async logout() {
      this.token = null;
      localStorage.removeItem("token");
    },
  },
});
