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
          <RouterLink to="/" class="nav-pill" active-class="is-active">
            元件展台 (.ce.vue)
          </RouterLink>
          <RouterLink to="/migration" class="nav-pill" active-class="is-active">
            員工管理 Vue 2 → 3 實戰
          </RouterLink>
          <RouterLink to="/architecture" class="nav-pill" active-class="is-active">
            ADR-001 與資安基線
          </RouterLink>
        </nav>

        <div class="progress-chip" title="Pinia Store 即時追蹤遷移檢核進度">
          <span class="dot"></span>
          <span>遷移進度 {{ store.progressPercent }}%</span>
        </div>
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
body {
  margin: 0;
  background: var(--cui-bg-page);
  color: var(--cui-text-body);
  font-family: var(--cui-font-base);
  line-height: var(--cui-lh-body);
}

.demo-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.demo-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--cui-border);
}

.demo-header-inner {
  max-width: 1120px;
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

.nav-pill {
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  color: var(--cui-text-secondary);
  padding: 8px 14px;
  border-radius: var(--cui-radius-pill);
  transition: var(--cui-transition);
}

.nav-pill:hover {
  background: var(--cui-surface-subtle);
  color: var(--cui-text-title);
}

.nav-pill.is-active {
  background: var(--cui-primary-light);
  color: var(--cui-primary-dark);
  border: 1px solid var(--cui-primary-border);
}

.progress-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--cui-radius-pill);
  background: var(--cui-success-light);
  color: var(--cui-success);
  font-size: 12px;
  font-weight: 600;
}

.progress-chip .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cui-success);
}

.demo-main {
  flex: 1;
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 28px 24px 48px;
  box-sizing: border-box;
}

.demo-footer {
  border-top: 1px solid var(--cui-border);
  background: var(--cui-surface);
}

.demo-footer-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--cui-text-muted);
}

/* Shared card helpers */
.panel-card {
  background: var(--cui-surface);
  border: 1px solid var(--cui-border);
  border-radius: var(--cui-radius-lg);
  padding: 22px 24px;
  box-shadow: var(--cui-shadow-card);
}

.section-title {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 700;
  color: var(--cui-text-title);
}

.section-desc {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--cui-text-secondary);
}

.tag-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--cui-radius-pill);
  font-size: 12px;
  font-weight: 600;
}

.tag-orange {
  background: var(--cui-primary-light);
  color: var(--cui-primary-dark);
  border: 1px solid var(--cui-primary-border);
}

.tag-green {
  background: var(--cui-success-light);
  color: var(--cui-success);
}

.tag-amber {
  background: var(--cui-warning-light);
  color: var(--cui-warning);
}

.code-block {
  margin: 0;
  padding: 14px 16px;
  border-radius: var(--cui-radius-md);
  background: #1e1d1b;
  color: #f4f4f2;
  font-family: var(--cui-font-mono);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-x: auto;
}
</style>
