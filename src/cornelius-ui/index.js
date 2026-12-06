import './index.css';
import { defineCustomElement } from 'vue';
import CorneliusButton from './components/CorneliusButton.ce.vue';

export function registerCorneliusWebComponents() {
  if (typeof customElements !== 'undefined' && !customElements.get('cornelius-button')) {
    const BtnElement = defineCustomElement(CorneliusButton);
    customElements.define('cornelius-button', BtnElement);
  }
}
