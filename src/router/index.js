import { createRouter, createWebHashHistory } from 'vue-router';
import ShowcaseView from '../views/ShowcaseView.vue';
import MigrationPlaybookView from '../views/MigrationPlaybookView.vue';
import ArchitectureView from '../views/ArchitectureView.vue';

const router = createRouter({
  // Hash history guarantees zero 404 on GitHub Pages static hosting
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'showcase', component: ShowcaseView },
    { path: '/migration', name: 'migration', component: MigrationPlaybookView },
    { path: '/architecture', name: 'architecture', component: ArchitectureView },
  ],
});

export default router;
