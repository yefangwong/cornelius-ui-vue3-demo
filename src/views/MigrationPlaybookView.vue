<script setup>
import { reactive, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useMigrationStore } from '../stores/migrationStore';
import { useMigrationFilter } from '../composables/useMigrationFilter';
import CorneliusInput from '../cornelius-ui/components/CorneliusInput.vue';

const store = useMigrationStore();
const { checklist, eventLog } = storeToRefs(store);

// Case 1: Composable replacing Vue 2 Mixins
const { keyword, selectedCategory, filteredItems, resetFilter } = useMigrationFilter(checklist);

// Case 4: Vue 3 Proxy native reactivity (replaces Vue.set & array index mutation traps)
const proxyDemo = reactive({
  applicant: '林小姐',
  riders: ['住院日額', '實支實付'],
});
const extraFieldCount = ref(0);

function addDynamicProperty() {
  extraFieldCount.value += 1;
  // In Vue 2, assigning a brand-new property required Vue.set(obj, key, val) to stay reactive!
  proxyDemo[`dynamicTag_${extraFieldCount.value}`] = `已透過 Proxy 原生追蹤 #${extraFieldCount.value}`;
  store.pushEvent('Proxy Demo', `動態新增屬性 dynamicTag_${extraFieldCount.value}（無需 Vue.set）`);
}

function mutateArrayByIndex() {
  // In Vue 2, arr[0] = newVal was NOT reactive without Vue.set or splice()
  proxyDemo.riders[0] = `住院日額（已於 ${new Date().toLocaleTimeString('zh-TW', { hour12: false })} 直接索引更新）`;
  store.pushEvent('Proxy Demo', '直接透過陣列索引 riders[0] 觸發響應式更新');
}

// Case 5: Native <dialog> modal (zero 3rd-party modal dependency)
const dialogRef = ref(null);
function openNativeDialog() {
  dialogRef.value?.showModal();
}
function closeNativeDialog() {
  dialogRef.value?.close();
}

const codeSnippets = {
  vModelOld: `// Vue 2: value + @input + .sync 語法割裂
props: { value: String, title: String },
methods: {
  onInput(e) {
    this.$emit('input', e.target.value)
    this.$emit('update:title', 'new')
  }
}`,
  vModelNew: `// Vue 3.4+: defineModel() 統一多重雙向綁定
const model = defineModel()
const title = defineModel('title')
// 直接賦值 model.value = '...' 即自動同步父元件`,
  reactivityOld: `// Vue 2 (Object.defineProperty 限制)
this.form.newProp = 'x'     // ❌ 畫面不更新！必須 Vue.set()
this.items[0] = 'updated'   // ❌ 畫面不更新！必須 splice()`,
  reactivityNew: `// Vue 3 (ES6 Proxy 深層攔截)
form.newProp = 'x'          // ✅ 原生響應式更新
items[0] = 'updated'        // ✅ 原生響應式更新`,
};
</script>

<template>
  <div class="playbook-stack">
    <section class="panel-card">
      <span class="tag-badge tag-orange">實戰升級對照</span>
      <h2 class="section-title" style="margin-top: 10px">Vue 2 → Vue 3 五大核心破口互動驗證板</h2>
      <p class="section-desc">
        針對企業系統從 Vue 2 EOL 升級至 Vue 3 最常踩到的 5 個架構破口，提供可實際操作的 Vue 3 實作與即時狀態觀測。
      </p>

      <!-- Case 1 & 3: Composable + Pinia Store -->
      <div class="case-box">
        <div class="case-header">
          <h3>Case 1 &amp; 3｜Mixins → Composable ＋ EventBus → Pinia Setup Store</h3>
          <span class="tag-badge tag-green">即時互動</span>
        </div>
        <p class="case-summary">
          使用 <code>useMigrationFilter(checklist)</code> 明確傳入資料源並回傳過濾結果，徹底消除 Vue 2 Mixins 的「隱式來源與命名衝突」；勾選狀態即時同步至右上角 Header（透過 <code>Pinia</code>，取代已移除的 <code>$on/$off</code> EventBus）。
        </p>

        <div class="filter-bar">
          <div style="flex: 1; min-width: 220px">
            <CorneliusInput v-model="keyword" placeholder="搜尋遷移檢核項目（例如 Pinia、Vite）" />
          </div>
          <select v-model="selectedCategory" class="cat-select">
            <option value="all">全部分類</option>
            <option value="architecture">架構共存</option>
            <option value="syntax">語法遷移</option>
            <option value="state">狀態管理</option>
            <option value="security">資安升級</option>
          </select>
          <button type="button" class="reset-btn" @click="resetFilter">重置</button>
        </div>

        <ul class="check-list">
          <li v-for="item in filteredItems" :key="item.id" class="check-row">
            <label class="check-label">
              <input type="checkbox" :checked="item.done" @change="store.toggleItem(item.id)" />
              <span class="phase-pill">{{ item.phase }}</span>
              <span :class="{ 'is-done': item.done }">{{ item.title }}</span>
            </label>
          </li>
        </ul>

        <div class="event-stream">
          <div class="event-title">Pinia 跨元件即時事件流（取代 Vue 2 EventBus）：</div>
          <div v-for="ev in eventLog" :key="ev.id" class="event-row">
            <span class="ev-time">{{ ev.time }}</span>
            <span class="ev-src">{{ ev.source }}</span>
            <span>{{ ev.message }}</span>
          </div>
        </div>
      </div>

      <!-- Case 2: v-model & defineModel -->
      <div class="case-box">
        <div class="case-header">
          <h3>Case 2｜value / @input ＋ .sync ➔ Vue 3 多重 v-model &amp; defineModel()</h3>
          <span class="tag-badge tag-amber">語法破壞性變更</span>
        </div>
        <div class="diff-grid">
          <div>
            <div class="diff-label is-old">Vue 2 舊寫法</div>
            <pre class="code-block"><code>{{ codeSnippets.vModelOld }}</code></pre>
          </div>
          <div>
            <div class="diff-label is-new">Vue 3.4+ 現代寫法</div>
            <pre class="code-block"><code>{{ codeSnippets.vModelNew }}</code></pre>
          </div>
        </div>
      </div>

      <!-- Case 4: Proxy Reactivity -->
      <div class="case-box">
        <div class="case-header">
          <h3>Case 4｜告別 Vue.set()：Vue 3 Proxy 原生深層響應實測</h3>
          <span class="tag-badge tag-green">點擊實測</span>
        </div>
        <div class="diff-grid" style="margin-bottom: 14px">
          <div>
            <div class="diff-label is-old">Vue 2 (Object.defineProperty 陷阱)</div>
            <pre class="code-block"><code>{{ codeSnippets.reactivityOld }}</code></pre>
          </div>
          <div>
            <div class="diff-label is-new">Vue 3 (ES6 Proxy 原生攔截)</div>
            <pre class="code-block"><code>{{ codeSnippets.reactivityNew }}</code></pre>
          </div>
        </div>

        <div class="proxy-actions">
          <cornelius-button size="sm" label="+ 動態新增物件屬性 (免 Vue.set)" @click="addDynamicProperty"></cornelius-button>
          <cornelius-button size="sm" label="直接修改陣列 riders[0]" @click="mutateArrayByIndex"></cornelius-button>
        </div>
        <pre class="code-block" style="margin-top: 12px"><code>{{ JSON.stringify(proxyDemo, null, 2) }}</code></pre>
      </div>

      <!-- Case 5: v-if/v-for & Native Dialog -->
      <div class="case-box">
        <div class="case-header">
          <h3>Case 5｜v-if / v-for 優先級反轉防呆 ＋ 原生 &lt;dialog&gt; 彈窗</h3>
          <span class="tag-badge tag-orange">A11y 最佳實踐</span>
        </div>
        <p class="case-summary">
          Vue 3 中 <code>v-if</code> 優先級已高於 <code>v-for</code>（與 Vue 2 相反），同標籤混用會造成變數未定義錯誤；一律改用 <code>computed</code>（如上方 <code>filteredItems</code>）先行過濾。另搭配瀏覽器原生 Top-Layer <code>&lt;dialog&gt;</code> 實作無 z-index 戰爭的彈窗。
        </p>
        <cornelius-button size="sm" label="開啟原生 <dialog> 升級檢核提醒" @click="openNativeDialog"></cornelius-button>

        <dialog ref="dialogRef" class="cui-native-dialog">
          <h4 style="margin: 0 0 8px">Vue 2 → Vue 3 上線前 3 秒自檢</h4>
          <ul style="margin: 0 0 16px; padding-left: 18px; font-size: 13.5px">
            <li>是否已將同元素的 <code>v-if</code> 與 <code>v-for</code> 拆離改由 <code>computed</code> 過濾？</li>
            <li>子元件是否皆已顯式宣告 <code>defineEmits()</code>，避免原生事件重複觸發？</li>
            <li>所有第三方套件是否已升級至支援 Vue 3 且 <code>npm audit</code> 無高危漏洞？</li>
          </ul>
          <cornelius-button size="sm" label="確認關閉" @click="closeNativeDialog"></cornelius-button>
        </dialog>
      </div>
    </section>
  </div>
</template>

<style scoped>
.playbook-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.case-box {
  padding: 20px;
  border-radius: var(--cui-radius-md);
  border: 1px solid var(--cui-border);
  background: #fcfcfb;
  margin-bottom: 18px;
}

.case-box:last-child {
  margin-bottom: 0;
}

.case-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.case-header h3 {
  margin: 0;
  font-size: 16px;
  color: var(--cui-text-title);
}

.case-summary {
  margin: 0 0 14px;
  font-size: 13.5px;
  color: var(--cui-text-secondary);
}

.filter-bar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 14px;
}

.cat-select {
  padding: 10px 12px;
  border-radius: var(--cui-radius-md);
  border: 1px solid var(--cui-border);
  background: var(--cui-surface);
  font-family: inherit;
  font-size: 13px;
}

.reset-btn {
  padding: 10px 14px;
  border-radius: var(--cui-radius-md);
  border: 1px solid var(--cui-border);
  background: var(--cui-surface);
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
}

.check-list {
  list-style: none;
  margin: 0 0 14px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.check-row {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--cui-surface);
  border: 1px solid var(--cui-border);
}

.check-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  cursor: pointer;
}

.phase-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--cui-primary-light);
  color: var(--cui-primary-dark);
}

.is-done {
  color: var(--cui-text-secondary);
}

.event-stream {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--cui-surface-subtle);
  font-size: 12.5px;
}

.event-title {
  font-weight: 700;
  color: var(--cui-text-title);
  margin-bottom: 6px;
}

.event-row {
  display: flex;
  gap: 8px;
  padding: 3px 0;
  border-bottom: 1px dashed rgba(0, 0, 0, 0.06);
}

.ev-time {
  font-family: var(--cui-font-mono);
  color: var(--cui-text-muted);
}

.ev-src {
  font-weight: 600;
  color: var(--cui-primary-dark);
}

.diff-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 12px;
}

.diff-label {
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 6px;
}

.diff-label.is-old {
  color: var(--cui-danger);
}

.diff-label.is-new {
  color: var(--cui-success);
}

.proxy-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.cui-native-dialog {
  border: 1px solid var(--cui-border);
  border-radius: var(--cui-radius-lg);
  padding: 22px 24px;
  max-width: 480px;
  box-shadow: var(--cui-shadow-modal);
  font-family: var(--cui-font-base);
}

.cui-native-dialog::backdrop {
  background: rgba(30, 29, 27, 0.45);
  backdrop-filter: blur(3px);
}
</style>
