<template>
  <div v-if="authStore.isLoaded" class="app-container">
    <BaseHeader />
    <main class="main-content">
      <router-view />
    </main>
    <BaseTabbar />
  </div>
  <div v-else class="loading">
    加载权限中...
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount } from 'vue';
import { useAuthStore } from '@/store/auth';
import BaseHeader from '@/components/layout/BaseHeader.vue';
import BaseTabbar from '@/components/layout/BaseTabbar.vue';

const authStore = useAuthStore();

onBeforeMount(async () => {
  await authStore.init();
});
</script>

<style lang="less">
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #f5f5f5;
}

.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 50px; /* Space for Tabbar */
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 18px;
  color: #999;
}
</style>
