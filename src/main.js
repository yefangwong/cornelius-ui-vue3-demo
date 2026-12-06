import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { registerCorneliusWebComponents } from './cornelius-ui';

// Register <cornelius-button> as native W3C Web Component (Shadow DOM)
registerCorneliusWebComponents();

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
