import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/katalog',
      name: 'catalog',
      component: () => import('@/views/CatalogView.vue'),
    },
    {
      path: '/telefon/:id',
      name: 'phone-detail',
      component: () => import('@/views/PhoneDetailView.vue'),
      props: true,
    },
    {
      path: '/porovnanie',
      name: 'compare',
      component: () => import('@/views/CompareView.vue'),
    },
    {
      path: '/oblubene',
      name: 'favorites',
      component: () => import('@/views/FavoritesView.vue'),
    },
    {
      path: '/recenzie',
      name: 'feedback',
      component: () => import('@/views/FeedbackView.vue'),
    },
    {
      // Každá iná adresa → stránka 404
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
