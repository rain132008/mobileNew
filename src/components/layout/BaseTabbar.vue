<template>
  <div class="base-tabbar">
    <div 
      v-if="authStore.hasPermission('MENU_HOME')"
      class="tab-item" 
      :class="{ active: route.path === '/' }"
      @click="router.push('/')"
    >
      首页
    </div>
    <div 
      v-if="authStore.hasPermission('MENU_BUSINESS')"
      class="tab-item" 
      :class="{ active: route.path === '/business' }"
      @click="router.push('/business')"
    >
      经营
    </div>
    <div 
      v-if="authStore.hasPermission('MENU_OPERATION')"
      class="tab-item" 
      :class="{ active: route.path === '/operation' }"
      @click="router.push('/operation')"
    >
      运营
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/store/auth';
import { useRouter, useRoute } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();
</script>

<style scoped lang="less">
.base-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50px;
  background: #fff;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-around;
  align-items: center;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 14px;
    color: #666;
    cursor: pointer;

    &.active {
      color: #1890ff;
      font-weight: bold;
    }
  }
}
</style>
