<template>
  <div class="card-loader">
    <component :is="loadedComponent" v-bind="config.props" v-if="loadedComponent" />
    <div v-else class="loading-card">Loading Card...</div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue';

const props = defineProps<{
  config: {
    id: string;
    type: string;
    props?: Record<string, any>;
  };
}>();

// Map fake types to local files
const componentMap: Record<string, any> = {
  TrendChart: defineAsyncComponent(() => import('@/components/fake-cards/TrendChart.vue')),
  KpiStats: defineAsyncComponent(() => import('@/components/fake-cards/KpiStats.vue')),
  SimpleTable: defineAsyncComponent(() => import('@/components/fake-cards/SimpleTable.vue'))
};

const loadedComponent = computed(() => {
  return componentMap[props.config.type] || null;
});
</script>

<style scoped>
.loading-card {
  padding: 20px;
  text-align: center;
  background: #f0f0f0;
  border-radius: 8px;
  margin: 10px;
}
</style>
