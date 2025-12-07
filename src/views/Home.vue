<template>
  <div class="home-page">
    <h1>首页</h1>
    <p>欢迎回来，{{ authStore.userInfo?.userName }}</p>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/store/auth';
const authStore = useAuthStore();
</script>

<style scoped>
.home-page {
  padding: 20px;
}
</style>
