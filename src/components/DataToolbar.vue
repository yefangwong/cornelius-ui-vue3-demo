<script setup>
/**
 * DataToolbar.vue
 * Upgraded from madaga/csp-portal-web/src/main/resources/static/js/components/DataToolbar.js
 * Uses authentic <cornelius-button> (.ce.vue) + CorneliusUI buttons.css (.cui-btn-*)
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
      class="cui-btn cui-btn-secondary cui-btn-sm"
      :disabled="!hasSelection"
      @click="emit('edit')"
    >
      ✎ 修改選取
    </button>
    <button
      type="button"
      class="cui-btn cui-btn-danger cui-btn-sm"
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
</style>
