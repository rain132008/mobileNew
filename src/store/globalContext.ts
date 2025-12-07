import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useGlobalContextStore = defineStore('globalContext', () => {
    const dateRange = ref('2023-10');
    const orgId = ref('org-001');

    function setDateRange(date: string) {
        dateRange.value = date;
    }

    function setOrgId(id: string) {
        orgId.value = id;
    }

    return {
        dateRange,
        orgId,
        setDateRange,
        setOrgId
    };
});
