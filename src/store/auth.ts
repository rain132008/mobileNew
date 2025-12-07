import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import authData from '@/mocks/auth.json';

export const useAuthStore = defineStore('auth', () => {
    const permissions = ref<Set<string>>(new Set());
    const userInfo = ref<any>(null);
    const isLoaded = ref(false);

    // Simulate async fetch
    async function init() {
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                userInfo.value = {
                    userId: authData.userId,
                    userName: authData.userName,
                    avatar: authData.avatar
                };
                permissions.value = new Set(authData.permissions);
                isLoaded.value = true;
                console.log('权限加载完成');
                resolve();
            }, 500);
        });
    }

    function hasPermission(code: string): boolean {
        if (!code) return true;
        return permissions.value.has(code);
    }

    return {
        userInfo,
        permissions,
        isLoaded,
        init,
        hasPermission
    };
});
