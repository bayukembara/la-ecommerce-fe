<template>
  <div class="container mt-5">
    <h2 class="mb-5 fw-semibold text-center">Login</h2>
    <form @submit.prevent="login" class="d-flex flex-column align-items-center">
      <div class="form-group mb-3 w-100" style="max-width: 400px">
        <input
          v-model="email"
          placeholder="Email"
          type="email"
          class="form-control"
          required
        />
      </div>

      <div class="form-group mb-3 w-100" style="max-width: 400px">
        <input
          v-model="password"
          placeholder="Password"
          type="password"
          class="form-control"
          required
        />
      </div>

      <div class="form-group mb-3">
        <button
          type="submit"
          class="btn btn-outline-success w-100"
          style="max-width: 400px"
        >
          Login
        </button>
      </div>

      <p v-if="error" class="text-danger text-center">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const auth = useAuthStore();
const router = useRouter();

const login = async () => {
  try {
    await auth.login(email.value, password.value);
    await auth.getUser();

    if (auth.user) {
      router.push("/logged-in");
    } else {
      alert("Login failed: User not loaded.");
    }
  } catch (error) {
    alert("Login failed. Please check credentials.");
    console.error(error);
  }
};
</script>
