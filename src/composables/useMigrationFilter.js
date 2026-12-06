import { computed, ref } from 'vue';

/**
 * Vue 3 Composable: replaces Vue 2 Mixins.
 * Explicit input/output eliminates implicit naming collisions and makes data origin traceable.
 */
export function useMigrationFilter(itemsRef) {
  const keyword = ref('');
  const selectedCategory = ref('all');

  const filteredItems = computed(() => {
    const q = keyword.value.trim().toLowerCase();
    return itemsRef.value.filter((item) => {
      const matchCategory =
        selectedCategory.value === 'all' || item.category === selectedCategory.value;
      const matchKeyword =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.phase.toLowerCase().includes(q);
      return matchCategory && matchKeyword;
    });
  });

  function resetFilter() {
    keyword.value = '';
    selectedCategory.value = 'all';
  }

  return {
    keyword,
    selectedCategory,
    filteredItems,
    resetFilter,
  };
}
