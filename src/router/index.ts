import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'Home',
        component: () => import('@/views/Home.vue')
    },
    {
        path: '/business',
        name: 'Business',
        component: () => import('@/views/Business.vue')
    },
    // Placeholder for Operation
    {
        path: '/operation',
        name: 'Operation',
        component: () => import('@/views/Home.vue') // Reuse Home for demo
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
