<template>
  <div class="card trend-chart">
    <h3>{{ title }}</h3>
    <div class="content">
      <p>Mock Trend Chart</p>
      <p>Data Range: {{ globalContextStore.dateRange }}</p>
      <p>Org ID: {{ globalContextStore.orgId }}</p>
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
  console.log(`Cards initiating request with Date: [${newDate}] Org: [${newOrg}]`);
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
</style>
