<template>
  <header class="base-header">
    <div class="left">
      <img v-if="userInfo?.avatar" :src="userInfo.avatar" alt="avatar" class="avatar" />
      <span class="username">{{ userInfo?.userName }}</span>
    </div>
    <div class="right">
      <select v-model="currentDate" @change="updateContext">
        <option value="2023-10">2023-10</option>
        <option value="2023-11">2023-11</option>
        <option value="2023-12">2023-12</option>
      </select>
      <select v-model="currentOrg" @change="updateContext">
        <option value="org-001">总部</option>
        <option value="org-002">华东分部</option>
      </select>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAuthStore } from '@/store/auth';
import { useGlobalContextStore } from '@/store/globalContext';

const authStore = useAuthStore();
const globalContextStore = useGlobalContextStore();

const userInfo = computed(() => authStore.userInfo);

const currentDate = ref(globalContextStore.dateRange);
const currentOrg = ref(globalContextStore.orgId);

function updateContext() {
  globalContextStore.setDateRange(currentDate.value);
  globalContextStore.setOrgId(currentOrg.value);
}
</script>

<style scoped lang="less">
.base-header {
  height: 50px;
  background: #fff;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;

  .left {
    display: flex;
    align-items: center;
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: 8px;
    }
    .username {
      font-weight: 500;
    }
  }

  .right {
    select {
      margin-left: 8px;
      padding: 4px;
    }
  }
}
</style>
