import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('@/views/HomeView.vue')
        },
        {
            path: '/auth',
            name: 'auth',
            component: () => import('@/views/AuthView.vue')
        },
        {
            path: '/user',
            name: 'user',
            component: () => import('@/views/ProfileView.vue')
        }
    ]
});

router.beforeEach((to, from) => {
    if (to.name === '/user' && !checkAuth()) return { name: '/auth' };
    if (to.name === '/auth' && checkAuth()) return { name: '/user' };
    return true;
});

function checkAuth() {
    const result = Boolean(
        localStorage.getItem('jwt') && localStorage.getItem('user')
    );
    if (!result) localStorage.clear();
    return result;
}

export default router;
