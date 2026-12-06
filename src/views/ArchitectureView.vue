<script setup>
const phases = [
  {
    stage: 'Stage 1 · 共存橋接 (Coexist)',
    goal: '零停機導入 Vue 3 元件',
    detail:
      '利用 Vue 3 .ce.vue 編譯為標準 Web Components（Shadow DOM），直接嵌入舊版 Vue 2 / JSP / Thymeleaf 頁面，徹底避免 CSS 汙染與大爆炸重寫風險。',
  },
  {
    stage: 'Stage 2 · 狀態與語法現代化 (Refactor)',
    goal: '脫離 jQuery 與全域字串模板',
    detail:
      '將 emp/show.html 與 DataToolbar.js 逐頁重構為 <script setup> SFC、顯式 defineEmits 與 defineModel()，並以 Pinia 管理跨頁狀態。',
  },
  {
    stage: 'Stage 3 · 供應鏈安全與建置提速 (Hardening)',
    goal: '解除 Vue 2 EOL 資安紅燈',
    detail:
      '自舊版 Webpack / EOL Node 20 升級至 Vite 8.4 + Node 22 LTS，落實 npm ci + npm audit 0 vulnerabilities 門禁，滿足金融與企業資安稽核要求。',
  },
];

const metrics = [
  { label: 'Vue 核心版本', value: 'Vue 3.5 + Pinia 3', note: '脫離 Vue 2 (2023/12/31 EOL)' },
  { label: '構建工具鏈', value: 'Vite 8.4 + Node 22 LTS', note: '毫秒級 HMR 與極速生產打包' },
  { label: '元件封裝標準', value: 'CorneliusUI (.ce.vue + .cui-*)', note: 'Shadow DOM + 純語意 CSS 系統' },
  { label: '安全稽核基線', value: '0 Vulnerabilities', note: 'npm audit 零高/中危漏洞' },
];
</script>

<template>
  <div class="arch-stack">
    <section class="cui-card">
      <div class="cui-card-header">
        <h2 class="cui-card-title">為什麼企業 Vue 2 升級需要 Design System + 資安治理雙軌並行？</h2>
        <span class="cui-badge cui-badge-success">ADR-001 · 資安基線</span>
      </div>
      <p class="section-desc">
        Vue 2 已於 2023 年 12 月 31 日正式停止官方安全維護（EOL）。金融與大型企業系統升級的真正挑戰不在語法改寫，而在於<strong>如何在不中斷線上交易與既有版面的前提下，同時完成技術債清理與供應鏈零漏洞合規</strong>。
      </p>

      <div class="metric-grid">
        <div v-for="m in metrics" :key="m.label" class="cui-card cui-stat-card">
          <div class="cui-stat-label">{{ m.label }}</div>
          <div class="metric-value">{{ m.value }}</div>
          <div class="metric-note">{{ m.note }}</div>
        </div>
      </div>
    </section>

    <section class="cui-card">
      <div class="cui-card-header">
        <h3 class="cui-card-title">三階段絞殺榕遷移路線圖（Strangler Fig Migration）</h3>
        <span class="cui-badge cui-badge-neutral">漸進式落地</span>
      </div>
      <div class="phase-grid">
        <article v-for="p in phases" :key="p.stage" class="cui-card cui-stat-card">
          <span class="cui-badge cui-badge-warning" style="align-self: flex-start">{{ p.stage }}</span>
          <h4 class="phase-goal">{{ p.goal }}</h4>
          <p class="phase-detail">{{ p.detail }}</p>
        </article>
      </div>
    </section>

    <section class="cui-card">
      <div class="cui-card-header">
        <h3 class="cui-card-title">ADR-001：CorneliusUI 三大設計原則</h3>
      </div>
      <ul class="adr-list">
        <li>
          <strong>互動元件採用 Web Components（.ce.vue）</strong>：透過 Shadow DOM 達成 100% 樣式隔離，一次開發即可在 Vue 3、既有 Vue 2、JSP 乃至未來 React 頁面無痛共存。
        </li>
        <li>
          <strong>排版與基礎元件維持純語意 HTML + <code>.cui-*</code> CSS</strong>：拒絕過度元件化靜態文字，保留最佳無障礙（A11y）與極低 Bundle 體積。
        </li>
        <li>
          <strong>Apple HIG 實體微交互哲學</strong>：捨棄延遲感強的水波紋特效，改以 <code>::before</code> 柔和光影提亮與 <code>scale(0.96)</code> 零延遲實體按壓回饋，展現金融級沉穩質感。
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.arch-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  min-width: 0;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
}

.metric-value {
  font-size: 16px;
  font-weight: 700;
  color: var(--cui-text-title);
}

.metric-note {
  font-size: 12px;
  color: var(--cui-text-muted);
}

.phase-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
}

@media (max-width: 900px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .phase-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .metric-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.phase-goal {
  margin: 4px 0 0;
  font-size: 15.5px;
  color: var(--cui-text-title);
}

.phase-detail {
  margin: 0;
  font-size: 13.5px;
  color: var(--cui-text-secondary);
}

.adr-list {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
}
</style>
