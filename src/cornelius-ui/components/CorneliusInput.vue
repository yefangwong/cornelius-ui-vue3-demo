<script setup>
import { useId } from 'vue';

// Vue 3.4+ defineModel() wrapping authentic CorneliusUI forms.css (.cui-form-group / .cui-label / .cui-input)
const model = defineModel({ type: String, default: '' });

defineProps({
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
});

const inputId = useId();
</script>

<template>
  <div class="cui-form-group" style="margin-bottom: 0">
    <label v-if="label" :for="inputId" class="cui-label">
      {{ label }}
    </label>
    <input
      :id="inputId"
      v-model="model"
      class="cui-input"
      :class="{ 'is-error': Boolean(error) }"
      :placeholder="placeholder"
      :disabled="disabled"
      :aria-invalid="Boolean(error)"
    />
    <p v-if="error" class="cui-field-msg is-error">{{ error }}</p>
    <p v-else-if="hint" class="cui-field-msg">{{ hint }}</p>
  </div>
</template>

<style scoped>
.cui-input.is-error {
  border-color: var(--cui-danger);
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12);
}

.cui-field-msg {
  margin: 0;
  font-size: 12px;
  color: var(--cui-text-secondary);
}

.cui-field-msg.is-error {
  color: var(--cui-danger);
  font-weight: 500;
}
</style>
