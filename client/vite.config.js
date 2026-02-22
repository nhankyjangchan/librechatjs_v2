import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    root: process.cwd(),
    base: '/',
    mode: 'development',
    plugins: [vue(), vueDevTools(), tailwindcss()],
    publicDir: 'public',
    resolve: {
        alias: {
            '@': resolve(import.meta.dirname, './src')
        }
    },
    server: {
        host: 'localhost',
        port: 4040,
        strictPort: true,
        proxy: {
            '/api': {
                target: 'http://localhost:8080',
                changeOrigin: true
            }
        }
    },
    build: {
        outDir: 'dist',
        sourcemap: true
    }
});
