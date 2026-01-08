import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
    {
        path: '/',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/Login.vue'),
        meta: { layout: 'LoginLayout', guestOnly: true }
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('@/views/Register.vue'),
        meta: { layout: 'LoginLayout', guestOnly: true }
    },
    {
        path: '/clients',
        name: 'Clients',
        component: () => import('@/views/Clients.vue'),
        meta: { requiresAuth: true }
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: { name: 'Dashboard' },
        meta: { requiresAuth: true },
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

router.beforeEach((to) => {
    const auth = useAuthStore()

    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return { name: 'Login' }
    }

    if (to.meta.guestOnly && auth.isAuthenticated) {
        return { name: 'Dashboard' }
    }
})

export default router
