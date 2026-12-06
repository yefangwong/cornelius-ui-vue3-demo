<script setup>
import { computed, reactive, ref } from 'vue';
import DataToolbar from '../components/DataToolbar.vue';
import CorneliusInput from '../cornelius-ui/components/CorneliusInput.vue';
import { useMigrationStore } from '../stores/migrationStore';

const store = useMigrationStore();

// Authentic data model migrated from madaga/csp-portal-web templates/emp/show.html
const depList = ref([
  { id: 1, name: '資訊部' },
  { id: 2, name: '財務部' },
  { id: 3, name: '研發部' },
]);

const list = ref([
  { id: 101, number: 'EMP-001', name: '林志明', gender: '男', age: 34, depId: 1 },
  { id: 102, number: 'EMP-002', name: '陳怡君', gender: '女', age: 29, depId: 2 },
  { id: 103, number: 'EMP-003', name: '張家豪', gender: '男', age: 38, depId: 3 },
]);

const searchName = ref('');
const searchDepId = ref('');
const selectedId = ref(null);

const filteredList = computed(() => {
  const q = searchName.value.trim().toLowerCase();
  return list.value.filter((emp) => {
    const matchName = !q || emp.name.toLowerCase().includes(q) || emp.number.toLowerCase().includes(q);
    const matchDep = !searchDepId.value || String(emp.depId) === String(searchDepId.value);
    return matchName && matchDep;
  });
});

function getDepName(depId) {
  return depList.value.find((d) => d.id === Number(depId))?.name || '未指派';
}

function selectRow(id) {
  selectedId.value = selectedId.value === id ? null : id;
}

// Native <dialog> state (replaces manual dialogVisible flags + jQuery DOM manipulation)
const dialogRef = ref(null);
const dialogType = ref('add'); // 'add' | 'edit'
const formError = ref('');
const empForm = reactive({
  id: null,
  number: '',
  name: '',
  gender: '男',
  age: '',
  depId: 1,
});

function openAddDialog() {
  dialogType.value = 'add';
  formError.value = '';
  Object.assign(empForm, {
    id: null,
    number: `EMP-00${list.value.length + 1}`,
    name: '',
    gender: '男',
    age: '30',
    depId: 1,
  });
  dialogRef.value?.showModal();
}

function openEditDialog() {
  const target = list.value.find((e) => e.id === selectedId.value);
  if (!target) return;
  dialogType.value = 'edit';
  formError.value = '';
  Object.assign(empForm, {
    id: target.id,
    number: target.number,
    name: target.name,
    gender: target.gender,
    age: String(target.age),
    depId: target.depId,
  });
  dialogRef.value?.showModal();
}

function saveEmployee() {
  if (!empForm.number.trim() || !empForm.name.trim()) {
    formError.value = '工號與姓名為必填欄位';
    return;
  }
  const ageNum = Number(empForm.age) || 0;
  if (dialogType.value === 'add') {
    const newId = Date.now();
    list.value.push({
      id: newId,
      number: empForm.number.trim(),
      name: empForm.name.trim(),
      gender: empForm.gender,
      age: ageNum,
      depId: Number(empForm.depId),
    });
    selectedId.value = newId;
    store.pushEvent('Emp CRUD', `新增員工 ${empForm.number} ${empForm.name}`);
  } else {
    const idx = list.value.findIndex((e) => e.id === empForm.id);
    if (idx !== -1) {
      list.value[idx] = {
        id: empForm.id,
        number: empForm.number.trim(),
        name: empForm.name.trim(),
        gender: empForm.gender,
        age: ageNum,
        depId: Number(empForm.depId),
      };
      store.pushEvent('Emp CRUD', `修改員工 ${empForm.number} ${empForm.name}`);
    }
  }
  dialogRef.value?.close();
}

function deleteSelected() {
  const target = list.value.find((e) => e.id === selectedId.value);
  if (!target) return;
  list.value = list.value.filter((e) => e.id !== target.id);
  selectedId.value = null;
  store.pushEvent('Emp CRUD', `刪除員工 ${target.number} ${target.name}`);
}

const snippets = {
  toolbarV2: `// Before: csp-portal-web/static/js/components/DataToolbar.js (Vue 2 CDN)
Vue.component('data-toolbar', {
  template: \`
    <div role="toolbar">
      <button @click="$emit('add')">新增</button>
      <button @click="$emit('edit')">修改</button>
      <button @click="$emit('delete')">刪除</button>
    </div>
  \`
});`,
  toolbarV3: [
    '<!-- After: DataToolbar.vue (Vue 3 SFC + Web Component) -->',
    '<script setup>',
    'defineProps({ hasSelection: Boolean });',
    "const emit = defineEmits(['add', 'edit', 'delete']);",
    '<' + '/script>',
    '<template>',
    '  <cornelius-button size="sm" label="+ 新增員工" @click="emit(\'add\')" />',
    '  <button :disabled="!hasSelection" @click="emit(\'edit\')">修改選取</button>',
    '  <button :disabled="!hasSelection" @click="emit(\'delete\')">刪除選取</button>',
    '<' + '/template>',
  ].join('\n'),
  empV2: `// Before: csp-portal-web/templates/emp/show.html (Vue 2 + jQuery 738 行單檔)
$(function () {
  let vue = new Vue({
    el: "#container",
    data: {
      list: [], depList: [], selectedId: -1,
      dialogVisible: false,
      empForm: { id: null, number: '', name: '', gender: '男', age: '', depId: '' }
    },
    created() { this.search(); this.getDepList(); }
  });
});`,
  empV3: `// After: Vue 3 <script setup>（脫離 jQuery，狀態與畫面邏輯清晰封裝）
const list = ref([...]);
const depList = ref([...]);
const selectedId = ref(null);
const filteredList = computed(() => /* 即時查詢與部門篩選 */);
const empForm = reactive({ id: null, number: '', name: '', gender: '男', age: '', depId: 1 });`,
};
</script>

<template>
  <div class="playbook-stack">
    <!-- Interactive Real-world Emp Management Demo -->
    <section class="panel-card">
      <div class="top-head">
        <div>
          <span class="tag-badge tag-orange">真實專案重構 · emp/show.html + DataToolbar.js</span>
          <h2 class="section-title" style="margin-top: 10px">
            Madaga 員工管理：從 Vue 2 CDN + jQuery 升級至 Vue 3 SFC
          </h2>
          <p class="section-desc">
            取材自 <code>madaga/csp-portal-web</code> 真實頁面（2023 Thymeleaf → 2024 Vue 2 CDN → 2026/07 <code>&lt;data-toolbar&gt;</code> → 2026/08 CorneliusUI → 本頁 Vue 3 SFC）。點選下方員工卡片即可操作新增、修改與刪除。
          </p>
        </div>
      </div>

      <div class="toolbar-strip">
        <div class="search-group">
          <div style="min-width: 210px; flex: 1">
            <CorneliusInput v-model="searchName" placeholder="搜尋工號或姓名（即時過濾）" />
          </div>
          <select v-model="searchDepId" class="dep-select" aria-label="篩選部門">
            <option value="">全部部門</option>
            <option v-for="d in depList" :key="d.id" :value="d.id">{{ d.name }}</option>
          </select>
        </div>

        <DataToolbar
          :has-selection="selectedId !== null"
          @add="openAddDialog"
          @edit="openEditDialog"
          @delete="deleteSelected"
        />
      </div>

      <div class="emp-grid">
        <article
          v-for="emp in filteredList"
          :key="emp.id"
          class="emp-card"
          :class="{ 'is-selected': selectedId === emp.id }"
          @click="selectRow(emp.id)"
        >
          <div class="emp-card-top">
            <span class="emp-num">{{ emp.number }}</span>
            <span class="tag-badge tag-orange">{{ getDepName(emp.depId) }}</span>
          </div>
          <h3 class="emp-name">{{ emp.name }}</h3>
          <div class="emp-meta">性別：{{ emp.gender }} · 年齡：{{ emp.age }} 歲</div>
        </article>
      </div>
      <p v-if="filteredList.length === 0" class="empty-tip">查無符合條件的員工資料。</p>

      <!-- Native <dialog> Modal for Add / Edit -->
      <dialog ref="dialogRef" class="cui-native-dialog">
        <h3 style="margin: 0 0 14px">{{ dialogType === 'add' ? '新增員工資料' : '修改員工資料' }}</h3>
        <div class="dialog-form">
          <CorneliusInput v-model="empForm.number" label="員工編號" placeholder="EMP-004" />
          <CorneliusInput v-model="empForm.name" label="姓名" placeholder="請輸入姓名" />
          <div class="inline-row">
            <label class="mini-field">
              性別
              <select v-model="empForm.gender" class="dep-select">
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </label>
            <label class="mini-field">
              年齡
              <input v-model="empForm.age" type="number" class="dep-select" min="18" max="80" />
            </label>
            <label class="mini-field">
              所屬部門
              <select v-model="empForm.depId" class="dep-select">
                <option v-for="d in depList" :key="d.id" :value="d.id">{{ d.name }}</option>
              </select>
            </label>
          </div>
          <p v-if="formError" class="err-msg">{{ formError }}</p>
        </div>
        <div class="dialog-actions">
          <button type="button" class="cancel-btn" @click="dialogRef?.close()">取消</button>
          <cornelius-button size="sm" label="儲存" @click="saveEmployee"></cornelius-button>
        </div>
      </dialog>
    </section>

    <!-- Authentic Before / After Code Comparison -->
    <section class="panel-card">
      <h3 class="section-title">真實程式碼升級對照（Before vs. After）</h3>
      <p class="section-desc">以下均為 <code>madaga/csp-portal-web</code> 實際存在的 Vue 2 寫法與本頁重構後的 Vue 3 SFC 對照。</p>

      <div class="case-box">
        <h4 class="case-sub">1. DataToolbar.js（全域字串模板）➔ DataToolbar.vue（SFC + defineEmits + Web Component）</h4>
        <div class="diff-grid">
          <div>
            <div class="diff-label is-old">Before · Vue 2 CDN</div>
            <pre class="code-block"><code>{{ snippets.toolbarV2 }}</code></pre>
          </div>
          <div>
            <div class="diff-label is-new">After · Vue 3 SFC</div>
            <pre class="code-block"><code>{{ snippets.toolbarV3 }}</code></pre>
          </div>
        </div>
      </div>

      <div class="case-box" style="margin-bottom: 0">
        <h4 class="case-sub">2. emp/show.html（jQuery + new Vue 物件型 data）➔ Vue 3 &lt;script setup&gt;（脫離 jQuery）</h4>
        <div class="diff-grid">
          <div>
            <div class="diff-label is-old">Before · Vue 2 + jQuery</div>
            <pre class="code-block"><code>{{ snippets.empV2 }}</code></pre>
          </div>
          <div>
            <div class="diff-label is-new">After · Vue 3 Composition API</div>
            <pre class="code-block"><code>{{ snippets.empV3 }}</code></pre>
          </div>
        </div>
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

.toolbar-strip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.search-group {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  flex: 1;
}

.dep-select {
  padding: 10px 12px;
  border-radius: var(--cui-radius-md);
  border: 1px solid var(--cui-border);
  background: var(--cui-surface);
  font-family: inherit;
  font-size: 13px;
}

.emp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 14px;
}

.emp-card {
  padding: 16px;
  border-radius: var(--cui-radius-md);
  border: 2px solid var(--cui-border);
  background: var(--cui-surface);
  cursor: pointer;
  transition: var(--cui-transition);
}

.emp-card:hover {
  border-color: var(--cui-primary-border);
  transform: translateY(-1px);
}

.emp-card.is-selected {
  border-color: var(--cui-primary);
  background: var(--cui-primary-light);
}

.emp-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.emp-num {
  font-family: var(--cui-font-mono);
  font-size: 12px;
  color: var(--cui-text-secondary);
}

.emp-name {
  margin: 0 0 4px;
  font-size: 17px;
  color: var(--cui-text-title);
}

.emp-meta {
  font-size: 12.5px;
  color: var(--cui-text-secondary);
}

.empty-tip {
  text-align: center;
  color: var(--cui-text-muted);
  font-size: 13.5px;
}

.cui-native-dialog {
  border: 1px solid var(--cui-border);
  border-radius: var(--cui-radius-lg);
  padding: 22px 24px;
  width: min(460px, 90vw);
  box-shadow: var(--cui-shadow-modal);
  font-family: var(--cui-font-base);
}

.cui-native-dialog::backdrop {
  background: rgba(30, 29, 27, 0.45);
  backdrop-filter: blur(3px);
}

.dialog-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.inline-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.mini-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12.5px;
  font-weight: 600;
}

.err-msg {
  margin: 0;
  color: var(--cui-danger);
  font-size: 12.5px;
  font-weight: 600;
}

.dialog-actions {
  margin-top: 18px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.cancel-btn {
  padding: 8px 16px;
  border-radius: var(--cui-radius-sm);
  border: 1px solid var(--cui-border);
  background: var(--cui-surface);
  cursor: pointer;
  font-weight: 600;
}

.case-box {
  margin-bottom: 18px;
}

.case-sub {
  margin: 0 0 10px;
  font-size: 14.5px;
  color: var(--cui-text-title);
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
</style>
