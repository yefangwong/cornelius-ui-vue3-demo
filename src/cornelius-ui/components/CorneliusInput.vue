<script setup>
import { useId } from 'vue';

// Vue 3.4+ defineModel(): replaces Vue 2's boilerplate value prop + $emit('input')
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
  <div class="cui-field">
    <label v-if="label" :for="inputId" class="cui-field-label">
      {{ label }}
    </label>
    <input
      :id="inputId"
      v-model="model"
      class="cui-input-native"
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
.cui-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cui-field-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--cui-text-title);
}

.cui-input-native {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 14px;
  font-size: 14px;
  font-family: var(--cui-font-base);
  color: var(--cui-text-body);
  background: var(--cui-surface);
  border: 1px solid rgba(30, 29, 27, 0.16);
  border-radius: var(--cui-radius-md);
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
  outline: none;
}

.cui-input-native:hover:not(:disabled) {
  border-color: rgba(30, 29, 27, 0.34);
}

/* Apple HIG soft ambient focus ring */
.cui-input-native:focus {
  border-color: var(--cui-primary);
  box-shadow: 0 0 0 3px rgba(226, 109, 56, 0.16);
}

.cui-input-native.is-error {
  border-color: var(--cui-danger);
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12);
}

.cui-input-native:disabled {
  background: var(--cui-surface-subtle);
  color: var(--cui-text-muted);
  cursor: not-allowed;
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
