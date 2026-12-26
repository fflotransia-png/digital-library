import LoginView from "./views/LoginView.js";
import DashboardView from "./views/DashboardView.js";
import BukuView from "./views/BukuView.js";
import AnggotaView from "./views/AnggotaView.js";
import AuthorView from "./views/AuthorView.js";
import PublisherView from "./views/PublisherView.js";
import PeminjamanView from "./views/PeminjamanView.js";

// Mengambil fungsi Vue
const { createApp } = window.Vue;

// Mengambil fungsi Vue Router
const { createRouter, createWebHashHistory } = window.VueRouter;

// Daftar halaman aplikasi
const routes = [
  {
    path: "/",
    redirect: "/dashboard",
  },

  {
    path: "/login",
    component: LoginView,
    meta: { guestOnly: true },
  },

  {
    path: "/dashboard",
    component: DashboardView,
    meta: { requiresAuth: true },
  },

  {
    path: "/buku",
    component: BukuView,
    meta: { requiresAuth: true },
  },

  {
    path: "/anggota",
    component: AnggotaView,
    meta: { requiresAuth: true },
  },

  {
    path: "/author",
    component: AuthorView,
    meta: { requiresAuth: true },
  },

  {
    path: "/publisher",
    component: PublisherView,
    meta: { requiresAuth: true },
  },

  {
    path: "/peminjaman",
    component: PeminjamanView,
    meta: { requiresAuth: true },
  },
];

// Membuat router
const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// Route Guard untuk memeriksa status login
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  if (to.meta.requiresAuth && !token) {
    next("/login");
  } else if (to.meta.guestOnly && token) {
    next("/dashboard");
  } else {
    next();
  }
});

// Membuat aplikasi Vue
const app = createApp({
  name: "PerpustakaanApp",
  template: `
    <router-view></router-view>
  `,
});

// Mengaktifkan router
app.use(router);

// Menampilkan aplikasi
app.mount("#app");
