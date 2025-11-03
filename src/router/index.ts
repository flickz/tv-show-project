import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import Listings from "@/shows/pages/Listings.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "Listings",
    component: Listings,
    props: (route) => ({
      page: parseInt(route.query.page as string) || 0,
    }),
  },
  {
    path: "/search",
    name: "Search",
    component: () => import("@/shows/pages/Search.vue"),
  },
  {
    path: "/show/:id",
    name: "ShowDetails",
    component: () => import("@/shows/pages/ShowDetails.vue"),
    props: true,
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/shared/pages/PageNotFound.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});

export default router;
