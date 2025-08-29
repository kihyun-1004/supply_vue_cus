import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'; // 추가: 스토어 임포트
import VueRouterTab from 'vue-router-tab';
import Axios from 'axios';
import js from './assets/js/script.js';
import mitt from 'mitt'
import VueToast from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-default.css'
import $ from 'jquery';
import 'jquery-ui-dist/jquery-ui';
import 'tabulator-tables/dist/css/tabulator_modern.min.css';

const emitter = mitt();
const app = createApp(App);
app.config.globalProperties.emitter = emitter
// Axios를 Vue의 프로토타입에 추가
app.config.globalProperties.$http = Axios;
app.config.globalProperties.$luxon = window.luxon;

app.use(router);
app.use(VueToast);
app.use(VueRouterTab);
app.use(js);
app.use(store); // Vuex 스토어를 등록
app.use($);
app.mount('#app');
