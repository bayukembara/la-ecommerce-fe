<template>
  <div class="container">
    <div
      class="d-flex justify-content-center flex-column align-items-center text-center"
      style="min-height: 100vh"
    >
      <div>
        <h2>Welcome {{ auth.user?.name }}</h2>
        <p v-if="!auth.user">You are not logged in.</p>
      </div>
      <button class="btn btn-outline-success mt-3" @click="logout">
        Logout
      </button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

onMounted(() => {
  if (auth.token) auth.getUser();
});

const logout = () => {
  auth.logout();
  router.push("/");
};
</script>
