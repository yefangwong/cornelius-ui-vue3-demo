import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

/**
 * Pinia Setup Store: replaces Vue 2 Vuex boilerplate (mutations/actions) & EventBus ($on/$off)
 */
export const useMigrationStore = defineStore('migration', () => {
  const checklist = ref([
    {
      id: 'ce-coexist',
      phase: 'Phase 1 · Coexist',
      title: 'Web Components (.ce.vue) Shadow DOM 樣式隔離嵌入舊系統',
      category: 'architecture',
      done: true,
    },
    {
      id: 'composition-api',
      phase: 'Phase 2 · Refactor',
      title: 'Options API & Mixins 重構為 <script setup> + Composables',
      category: 'syntax',
      done: true,
    },
    {
      id: 'v-model-sync',
      phase: 'Phase 2 · Refactor',
      title: 'value/@input 與 .sync 統一升級為 Vue 3 defineModel()',
      category: 'syntax',
      done: true,
    },
    {
      id: 'pinia-store',
      phase: 'Phase 2 · Refactor',
      title: '移除 EventBus ($on/$off) 並遷移至 Pinia Setup Store',
      category: 'state',
      done: true,
    },
    {
      id: 'vite-security',
      phase: 'Phase 3 · Hardening',
      title: 'Webpack 遷移至 Vite 8 + Node 22 LTS（npm audit 0 CVE）',
      category: 'security',
      done: true,
    },
  ]);

  const eventLog = ref([
    {
      id: 1,
      time: new Date().toLocaleTimeString('zh-TW', { hour12: false }),
      source: 'Pinia Store',
      message: 'Store 初始化完成（取代 Vue 2 EventBus）',
    },
  ]);

  const completedCount = computed(() => checklist.value.filter((item) => item.done).length);
  const progressPercent = computed(() =>
    Math.round((completedCount.value / checklist.value.length) * 100)
  );

  function toggleItem(id) {
    const target = checklist.value.find((item) => item.id === id);
    if (!target) return;
    target.done = !target.done;
    pushEvent('Checklist', `${target.done ? '完成' : '取消勾選'}「${target.title}」`);
  }

  function pushEvent(source, message) {
    eventLog.value.unshift({
      id: Date.now() + Math.random(),
      time: new Date().toLocaleTimeString('zh-TW', { hour12: false }),
      source,
      message,
    });
    if (eventLog.value.length > 8) {
      eventLog.value.pop();
    }
  }

  return {
    checklist,
    eventLog,
    completedCount,
    progressPercent,
    toggleItem,
    pushEvent,
  };
});
