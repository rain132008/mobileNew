<template>
  <div class="business-page">
    <div class="tabs">
      <div 
        v-for="tab in visibleTabs" 
        :key="tab.id"
        class="tab-item"
        :class="{ active: activeTabId === tab.id }"
        @click="activeTabId = tab.id"
      >
        {{ tab.name }}
      </div>
    </div>

    <div class="cards-container">
      <CardLoader 
        v-for="card in visibleCards" 
        :key="card.id"
        :config="card" 
      />
      <div v-if="visibleCards.length === 0" class="empty-state">
        暂无内容
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAuthStore } from '@/store/auth';
import pageConfig from '@/mocks/page-config.json';
import CardLoader from '@/components/CardLoader.vue';

interface TabConfig {
  id: string;
  name: string;
  authCode: string;
}

interface CardConfig {
  id: string;
  type: string;
  authCode: string;
  props?: Record<string, any>;
}

const authStore = useAuthStore();

// 1. Tabs Logic
const rawTabs = pageConfig.business_page.tabs as TabConfig[];
const visibleTabs = computed(() => {
  return rawTabs.filter((tab: TabConfig) => authStore.hasPermission(tab.authCode));
});

const activeTabId = ref(visibleTabs.value.length > 0 ? visibleTabs.value[0].id : '');

// 2. Cards Logic
const rawCardsMap = pageConfig.business_page.cards as Record<string, CardConfig[]>;

const visibleCards = computed(() => {
  if (!activeTabId.value) return [];
  const cards = rawCardsMap[activeTabId.value] || [];
  return cards.filter((card: CardConfig) => authStore.hasPermission(card.authCode));
});

</script>

<style scoped lang="less">
.business-page {
  .tabs {
    display: flex;
    background: #fff;
    padding: 10px 16px;
    overflow-x: auto;
    border-bottom: 1px solid #f0f0f0;
    
    .tab-item {
      margin-right: 20px;
      padding-bottom: 5px;
      font-size: 16px;
      color: #666;
      white-space: nowrap;
      
      &.active {
        color: #1890ff;
        border-bottom: 2px solid #1890ff;
        font-weight: 500;
      }
    }
  }

  .cards-container {
    padding: 10px;
  }

  .empty-state {
    text-align: center;
    padding: 40px;
    color: #999;
  }
}
</style>
