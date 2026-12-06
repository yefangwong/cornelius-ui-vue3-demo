<script setup>
/**
 * DataToolbar.vue
 * Upgraded from madaga/csp-portal-web/src/main/resources/static/js/components/DataToolbar.js
 * Vue 2: Vue.component('data-toolbar', { template: ... @click="$emit('add')" })
 * Vue 3: SFC <script setup> + explicit defineEmits + <cornelius-button> Web Component
 */
defineProps({
  hasSelection: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['add', 'edit', 'delete']);
</script>

<template>
  <div class="cui-toolbar" role="toolbar" aria-label="資料操作工具列">
    <cornelius-button size="sm" label="+ 新增員工" @click="emit('add')"></cornelius-button>
    <button
      type="button"
      class="toolbar-btn"
      :disabled="!hasSelection"
      @click="emit('edit')"
    >
      ✎ 修改選取
    </button>
    <button
      type="button"
      class="toolbar-btn is-danger"
      :disabled="!hasSelection"
      @click="emit('delete')"
    >
      ✕ 刪除選取
    </button>
  </div>
</template>

<style scoped>
.cui-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.toolbar-btn {
  padding: 7px 14px;
  border-radius: var(--cui-radius-sm);
  border: 1px solid var(--cui-border);
  background: var(--cui-surface);
  color: var(--cui-text-title);
  font-family: var(--cui-font-base);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--cui-transition);
}

.toolbar-btn:hover:not(:disabled) {
  background: var(--cui-surface-subtle);
  border-color: rgba(30, 29, 27, 0.28);
}

.toolbar-btn.is-danger {
  color: var(--cui-danger);
  border-color: rgba(220, 38, 38, 0.28);
  background: var(--cui-danger-light);
}

.toolbar-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
