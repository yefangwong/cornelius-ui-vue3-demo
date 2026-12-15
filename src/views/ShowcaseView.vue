<script setup>
import { computed, ref } from 'vue';
import CorneliusInput from '../cornelius-ui/components/CorneliusInput.vue';
import { useMigrationStore } from '../stores/migrationStore';

const store = useMigrationStore();

const btnSize = ref('md');
const btnLoading = ref(false);
const btnDisabled = ref(false);
const btnBlock = ref(false);
const clickCount = ref(0);

function handleWebComponentClick() {
  clickCount.value += 1;
  store.pushEvent('Web Component', `<cornelius-button size="${btnSize.value}"> 第 ${clickCount.value} 次點擊`);
}

function triggerSimulatedSubmit() {
  if (btnLoading.value) return;
  btnLoading.value = true;
  store.pushEvent('Async Action', '觸發非同步送出狀態 (loading=true)');
  setTimeout(() => {
    btnLoading.value = false;
    store.pushEvent('Async Action', '非同步表單驗證完成 (loading=false)');
  }, 900);
}

const policyHolder = ref('王大明');
const policyCode = ref('POL-2026-001');
const codeError = computed(() => {
  if (!policyCode.value.trim()) return '保單編號不可為空';
  if (!/^[A-Z]{3}-\d{4}-\d{3}$/.test(policyCode.value.trim())) {
    return '格式需符合 XXX-YYYY-NNN（例如 POL-2026-001）';
  }
  return '';
});

const designTokens = [
  { name: '--cui-primary', hex: '#E26D38', usage: '預設暖磚橙（支援自訂）· 主行動按鈕' },
  { name: '--cui-primary-light', hex: '#FFF3EC', usage: '暖橙淡底 · Active 狀態' },
  { name: '--cui-bg-page', hex: '#F8F8F7', usage: '紙質暖白 · 頁面底色' },
  { name: '--cui-text-title', hex: '#1E1D1B', usage: '深炭黑 · 標題文字' },
  { name: '--cui-success', hex: '#16A34A', usage: '語意綠 · 通過 / 零漏洞' },
  { name: '--cui-danger', hex: '#DC2626', usage: '語意紅 · 攔截 / 錯誤' },
];
</script>

<template>
  <div class="showcase-stack">
    <section class="cui-card hero-accent">
      <span class="cui-badge cui-badge-warning">Strangler Fig 絞殺榕共存策略</span>
      <h2 class="hero-title">用 Vue 3 Web Components + CorneliusUI Design System 實現零風險 Vue 2 升級</h2>
      <p class="hero-lead">
        面對企業既有 Vue 2 / JSP / Thymeleaf 系統，大爆炸式重寫往往伴隨高昂回歸風險。
        <strong>CorneliusUI</strong> 採用 Vue 3 原生 <code>defineCustomElement (.ce.vue)</code> 打包標準 W3C Web Components，
        以 Shadow DOM 100% 隔離樣式，並搭配純 CSS <code>.cui-*</code> 元件系統，讓新開發的 Vue 3 元件能直接嵌入舊頁面並存。
      </p>
    </section>

    <div class="two-col">
      <!-- Web Component Playground -->
      <section class="cui-card">
        <div class="cui-card-header">
          <h3 class="cui-card-title">1. 原生 Custom Element：&lt;cornelius-button&gt;</h3>
          <span class="cui-badge cui-badge-success">點擊 {{ clickCount }} 次</span>
        </div>
        <p class="section-desc">
          一字未改取自 <code>CorneliusButton.ce.vue</code>（Shadow DOM 隔離 + Apple HIG 實體微縮按壓反饋）。
        </p>

        <div class="controls-row">
          <label class="ctrl-item">
            尺寸
            <select v-model="btnSize" class="cui-select ctrl-select">
              <option value="sm">sm</option>
              <option value="md">md</option>
              <option value="lg">lg</option>
            </select>
          </label>
          <label class="ctrl-check"><input v-model="btnLoading" type="checkbox" /> loading</label>
          <label class="ctrl-check"><input v-model="btnDisabled" type="checkbox" /> disabled</label>
          <label class="ctrl-check"><input v-model="btnBlock" type="checkbox" /> block</label>
        </div>

        <div class="stage-box">
          <cornelius-button
            :size="btnSize"
            :loading="btnLoading || undefined"
            :disabled="btnDisabled || undefined"
            :block="btnBlock || undefined"
            label="按住體驗 Apple HIG 實體微縮"
            @click="handleWebComponentClick"
          ></cornelius-button>
        </div>

        <div class="action-bar">
          <button type="button" class="cui-btn cui-btn-outline cui-btn-sm" @click="triggerSimulatedSubmit">
            模擬 900ms 非同步 Loading
          </button>
          <span class="micro-note">可直接貼入任何 Vue 2 / JSP / React 頁面</span>
        </div>
      </section>

      <!-- Vue 3 defineModel Input Playground -->
      <section class="cui-card">
        <div class="cui-card-header">
          <h3 class="cui-card-title">2. CorneliusUI 表單：&lt;CorneliusInput&gt;</h3>
          <span class="cui-badge cui-badge-neutral">forms.css + defineModel</span>
        </div>
        <p class="section-desc">
          直接套用 <code>forms.css</code>（<code>.cui-form-group</code> / <code>.cui-label</code> / <code>.cui-input</code>）並以 Vue 3.4+ <code>defineModel()</code> 取代 Vue 2 <code>value/@input</code>。
        </p>

        <div class="form-stack">
          <CorneliusInput
            v-model="policyHolder"
            label="要保人姓名"
            placeholder="請輸入姓名"
            hint="試著修改內容，下方即時響應同步"
          />
          <CorneliusInput
            v-model="policyCode"
            label="保單編號（即時格式驗證）"
            placeholder="例如 POL-2026-001"
            :error="codeError"
            hint="格式正確：通過金融表單前置檢核"
          />
        </div>

        <div class="live-preview">
          <span>即時狀態：</span>
          <code>{ policyHolder: "{{ policyHolder }}", policyCode: "{{ policyCode }}", valid: {{ !codeError }} }</code>
        </div>
      </section>
    </div>

    <!-- Design Tokens -->
    <section class="cui-card">
      <div class="cui-card-header">
        <h3 class="cui-card-title">3. CorneliusUI 語意 Design Tokens（tokens.css）</h3>
        <span class="cui-badge cui-badge-neutral">純 CSS 變數驅動</span>
      </div>
      <div class="token-grid">
        <div v-for="t in designTokens" :key="t.name" class="cui-card cui-stat-card token-item">
          <div class="swatch" :style="{ background: t.hex }"></div>
          <div>
            <div class="token-name">{{ t.name }}</div>
            <div class="token-meta">{{ t.hex }} · {{ t.usage }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.showcase-stack {
  display: flex;
  flex-direction: column;
  gap: 22px;
  width: 100%;
  min-width: 0;
}

.hero-accent {
  background: linear-gradient(135deg, #ffffff 0%, #fff7f2 100%);
  border-color: var(--cui-primary-border);
}

.hero-title {
  margin: 12px 0 8px;
  font-size: 23px;
  font-weight: 700;
  color: var(--cui-text-title);
  line-height: 1.3;
  overflow-wrap: break-word;
}

.hero-lead {
  margin: 0;
  font-size: 14.5px;
  color: var(--cui-text-body);
  max-width: 860px;
  overflow-wrap: break-word;
}

.two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  width: 100%;
}

.two-col > * {
  min-width: 0;
}

@media (max-width: 768px) {
  .two-col {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero-title {
    font-size: 19px;
  }
}

.controls-row {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  margin-bottom: 16px;
  font-size: 13px;
}

.ctrl-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ctrl-select {
  width: auto;
  height: 36px;
  min-height: 36px;
  padding: 4px 32px 4px 10px;
}

.ctrl-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.stage-box {
  padding: 24px;
  border-radius: var(--cui-radius-md);
  background: var(--cui-surface-subtle);
  border: 1px dashed var(--cui-border);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 76px;
}

.action-bar {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.micro-note {
  font-size: 12px;
  color: var(--cui-text-muted);
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.live-preview {
  margin-top: 16px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--cui-surface-subtle);
  font-size: 12.5px;
  word-break: break-all;
}

.token-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
}

@media (max-width: 900px) {
  .token-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .token-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.token-item {
  flex-direction: row;
  align-items: center;
  padding: 12px 14px;
}

.swatch {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

.token-name {
  font-family: var(--cui-font-mono);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--cui-text-title);
}

.token-meta {
  font-size: 12px;
  color: var(--cui-text-secondary);
}
</style>
