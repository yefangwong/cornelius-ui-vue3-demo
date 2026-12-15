<script setup>
import { RouterLink, RouterView } from 'vue-router';
import { useMigrationStore } from './stores/migrationStore';

const store = useMigrationStore();
</script>

<template>
  <div class="demo-shell">
    <header class="demo-header">
      <div class="demo-header-inner">
        <div class="brand-group">
          <div class="brand-mark">C</div>
          <div>
            <h1 class="brand-title">CorneliusUI</h1>
            <p class="brand-sub">Vue 2 → Vue 3 企業級漸進式遷移實戰 Demo</p>
          </div>
        </div>

        <nav class="demo-nav" aria-label="主導覽">
          <RouterLink to="/" class="cui-btn cui-btn-sm cui-btn-pill nav-link" active-class="is-active">
            元件展台 (.ce.vue)
          </RouterLink>
          <a href="https://yefangwong.github.io/cornelius-ui/" target="_blank" rel="noopener" class="cui-btn cui-btn-sm cui-btn-pill nav-link">
            元件庫手冊 (cui-*) ↗
          </a>
          <RouterLink to="/migration" class="cui-btn cui-btn-sm cui-btn-pill nav-link" active-class="is-active">
            員工管理 Vue 2 → 3 實戰
          </RouterLink>
          <RouterLink to="/architecture" class="cui-btn cui-btn-sm cui-btn-pill nav-link" active-class="is-active">
            ADR-001 與資安基線
          </RouterLink>
        </nav>

        <span class="cui-badge cui-badge-success" title="Pinia Store 即時追蹤遷移檢核進度">
          ● 遷移進度 {{ store.progressPercent }}%
        </span>
      </div>
    </header>

    <main class="demo-main">
      <RouterView />
    </main>

    <footer class="demo-footer">
      <div class="demo-footer-inner">
        <span>CorneliusUI Design System · Vue 3.5 + Pinia 3 + Vite 8.4 + Web Components (Shadow DOM)</span>
        <span>Built by Ye-Fang Wong · Zero-CVE Frontend Baseline</span>
      </div>
    </footer>
  </div>
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  width: 100%;
  background: var(--cui-bg-page);
  color: var(--cui-text-body);
  font-family: var(--cui-font-base);
  line-height: var(--cui-lh-body);
}

#app {
  width: 100%;
}

code {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.demo-shell {
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.demo-header {
  position: sticky;
  top: 0;
  z-index: 20;
  width: 100%;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--cui-border);
}

.demo-header-inner {
  max-width: 1120px;
  width: 100%;
  min-width: 0;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--cui-primary);
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(226, 109, 56, 0.28);
}

.brand-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--cui-text-title);
  line-height: 1.2;
}

.brand-sub {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--cui-text-secondary);
}

.demo-nav {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.nav-link {
  color: var(--cui-text-secondary);
  background: transparent;
}

.nav-link:hover {
  background: var(--cui-surface-subtle);
  color: var(--cui-text-title);
}

.nav-link.is-active {
  background: var(--cui-primary-light);
  color: var(--cui-primary-dark);
  border-color: var(--cui-primary-border);
}

.demo-main {
  flex: 1;
  max-width: 1120px;
  width: 100%;
  min-width: 0;
  margin: 0 auto;
  padding: 28px 24px 48px;
  box-sizing: border-box;
}

.demo-footer {
  border-top: 1px solid var(--cui-border);
  background: var(--cui-surface);
  width: 100%;
}

.demo-footer-inner {
  max-width: 1120px;
  width: 100%;
  min-width: 0;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--cui-text-muted);
  overflow-wrap: anywhere;
}

.section-desc {
  margin: 0 0 18px;
  font-size: 14px;
  color: var(--cui-text-secondary);
}

.code-block {
  margin: 0;
  padding: 14px 16px;
  max-width: 100%;
  border-radius: var(--cui-radius-md);
  background: #1e1d1b;
  color: #f4f4f2;
  font-family: var(--cui-font-mono);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

@media (max-width: 640px) {
  .demo-header-inner {
    padding: 12px 18px;
    gap: 12px;
  }

  .demo-main {
    padding: 20px 18px 40px;
  }

  .demo-footer-inner {
    padding: 18px 20px;
    flex-direction: column;
    gap: 6px;
  }
}
</style>
