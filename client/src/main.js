import '@/assets/css/main.css';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from '@/App.vue';
import router from '@/routing/router';

const app = createApp(App);

app.config.warnHandler = (msg, instance, trace) => {
    console.warn(
        `[Vue Warn] ${new Date().toLocaleString()}\n`,
        `Message: ${msg}\n`,
        `Component: ${instance?.type?.name || 'Unknown'}\n`,
        `Trace: ${trace || 'No trace'}\n`
    );
};

app.config.errorHandler = (err, instance, info) => {
    console.error(
        `[Vue Error] ${new Date().toLocaleString()}\n`,
        `Error: ${err.toString()}\n`,
        `Component: ${instance?.type?.name || 'Unknown'}\n`,
        `Info: ${info}\n`,
        err.stack ? `Stack: ${err.stack}\n` : ''
    );
};

app.use(createPinia());
app.use(router);

app.mount('#app');
