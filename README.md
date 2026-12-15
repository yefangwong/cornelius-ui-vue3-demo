# CorneliusUI × Vue 2 → Vue 3 企業級漸進式遷移實戰 Demo

> **作者**：翁藝芳（Ye-Fang Wong）  
> **線上互動 Demo**：https://yefangwong.github.io/cornelius-ui-vue3-demo/  
> **定位**：聚焦企業／金融既有系統從 **Vue 2 (EOL)** 平滑升級至 **Vue 3** 的架構實戰作品集，結合自研 **CorneliusUI Design System（ADR-001）**、W3C Web Components 絞殺榕共存模式與零漏洞現代化前端工具鏈。

---

## 🎯 核心展示亮點

1. **元件展台（Web Components 絞殺榕共存策略）**
   - 原生 Vue 3 Custom Element `<cornelius-button>`（`CorneliusButton.ce.vue`）：透過 **Shadow DOM 100% 樣式隔離**，讓新開發的 Vue 3 元件可直接嵌入既有 Vue 2 / JSP / Thymeleaf 頁面，實現零風險漸進式升級。
   - Vue 3.4+ `defineModel()` 表單元件 `<CorneliusInput>`（取代 Vue 2 `value` / `@input`）＋ `useId()` 無障礙欄位綁定。
   - **Apple HIG 實體微交互**（`scale(0.96)` 零延遲實體按壓 ＋ 柔和光影提亮）與純語意 CSS Design Tokens。
2. **真實頁面重構實戰：`emp/show.html` ＋ `DataToolbar.js`（`#/migration`）**
   - 直接取材自 `madaga/csp-portal-web` 既有真實頁面（2023 Thymeleaf → 2024 Vue 2 CDN → 2026/07 `<data-toolbar>` → 2026/08 CorneliusUI → Vue 3 SFC）。
   - **DataToolbar**：從 Vue 2 全域 `Vue.component('data-toolbar', ...)` 字串模板升級為 Vue 3 SFC + 顯式 `defineEmits(['add', 'edit', 'delete'])` + `<cornelius-button>`。
   - **員工管理 CRUD**：從 jQuery `$(function(){})` + `new Vue({ el: '#container', data: { ... } })` 738 行單檔重構為 `<script setup>` + `ref/reactive/computed` + 原生 `<dialog>`，可直接在頁面上點選卡片操作查詢、新增、修改與刪除，並附真實 Before / After 程式碼對照。
3. **企業級架構與資安基線（`/architecture`）**
   - 完整呈現 **ADR-001** 設計決策與三階段絞殺榕遷移路線（Coexist → Refactor → Hardening）。
   - 現代化工具鏈：**Vue 3.5 + Pinia 3 + Vue Router 4 + Vite 8.4 + Node 22 LTS**，`npm audit` **0 vulnerabilities**。

---

## 🚀 本地啟動與打包

```bash
# 安裝依賴
npm install

# 啟動本地開發伺服器
npm run dev

# 執行資安掃描與生產打包（支援直接部署至 GitHub Pages）
npm audit
npm run build
npm run preview
```

---

## 📁 專案結構

```text
src/
├── cornelius-ui/
│   ├── tokens.css                       # 品牌可自訂 Design Tokens（預設暖磚橙）
│   ├── index.js                         # registerCorneliusWebComponents()
│   └── components/
│       ├── CorneliusButton.ce.vue       # Vue 3 Web Component (Shadow DOM)
│       └── CorneliusInput.vue           # Vue 3.4+ defineModel() Input
├── composables/
│   └── useMigrationFilter.js            # 取代 Vue 2 Mixins
├── stores/
│   └── migrationStore.js                # Pinia Setup Store（取代 EventBus/Vuex）
├── router/
│   └── index.js                         # Vue Router 4 (Hash Mode for GitHub Pages)
└── views/
    ├── ShowcaseView.vue                 # 分頁 1：CorneliusUI 互動展台
    ├── MigrationPlaybookView.vue        # 分頁 2：Vue 2 → Vue 3 五大破口對照板
    └── ArchitectureView.vue             # 分頁 3：ADR-001 與資安基線
```
