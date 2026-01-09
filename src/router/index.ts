import DashboardView from '@/views/DashboardView.vue'
import NeedsAttentionView from '@/views/NeedsAttentionView.vue'
import RequestDetailView from '@/views/RequestDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView
    },
    {
      path: '/request/:id',
      name: 'request-detail',
      component: RequestDetailView,
      props: true
    },
    {
      path: '/needs-attention',
      name: 'needs-attention',
      component: NeedsAttentionView
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView
    }
  ]
})

export default router
