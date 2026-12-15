import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';

const pages = import.meta.glob('./pages/*.vue');
const routes = Object.entries(pages).map(([file, component]) => {
    const pageName = file.replace('./pages/', '').replace('.vue', '');
    const path = pageName === 'ToDo' ? '/' : `/${pageName.toLowerCase()}`;

    return {
        path,
        name: pageName === 'ToDo' ? 'To Do' : pageName,
        component,
    };
});

routes.push({
    path: '/:pathMatch(.*)*',
    redirect: '/',
});

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes,
});

const app = createApp(App);
app.use(router);
app.mount('#app');