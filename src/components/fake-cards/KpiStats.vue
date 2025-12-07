<template>
  <div class="card kpi-stats">
    <h3>{{ title }}</h3>
    <div class="stats-grid">
      <div class="stat-item">
        <span class="label">Total Sales</span>
        <span class="value">¥1,234,567</span>
      </div>
      <div class="stat-item">
        <span class="label">Growth</span>
        <span class="value up">+12%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useGlobalContextStore } from '@/store/globalContext';

const props = defineProps<{
  title: string;
}>();

const globalContextStore = useGlobalContextStore();

watch(() => [globalContextStore.dateRange, globalContextStore.orgId], ([newDate, newOrg]) => {
  console.log(`KpiStats re-fetching for Date: [${newDate}]`);
});
</script>

<style scoped>
.card {
  background: white;
  margin: 10px;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.stats-grid {
  display: flex;
  justify-content: space-between;
}
.stat-item {
  display: flex;
  flex-direction: column;
}
.value.up {
  color: green;
}
</style>
