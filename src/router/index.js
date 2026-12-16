import { createRouter, createWebHistory } from 'vue-router'
import Trips from "../views/Trips.vue";
import ATrip from "../views/ATrip.vue";

const routes = [
  {
    path: '/Trips',
    name: 'Trips',
    component: Trips,
  },
  {
    path: '/ATrip/:id',
    name: 'ATrip',
    component: ATrip,
  },
  {
    path: "/:catchAll(.*)",
    name: "NotFound",
    component: Trips,
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
