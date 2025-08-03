import { createRouter, createWebHistory } from "vue-router";
import Login from "./pages/Login.vue";
import Register from "./pages/Register.vue";
import Home from "./pages/Home.vue";
import { useAuthStore } from "./stores/auth";

const routes = [
  { path: "/", name: "login", component: Login },
  { path: "/register", name: "register", component: Register },
  {
    path: "/logged-in",
    name: "home",
    component: Home,
    meta: { requiresAuth: true },
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.token) {
    return next({ name: "login" });
  }

  if ((to.name === "login" || to.name === "register") && auth.token) {
    return next({ name: "home" });
  }

  next();
});
