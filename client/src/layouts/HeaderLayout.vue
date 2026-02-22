<script setup>
import { computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import useAuthStore from '@/stores/authStore';

const authStore = useAuthStore();
const route = computed(() => (authStore.isAuth ? '/user' : '/auth'));
const buttonTitle = computed(() => (authStore.isAuth ? 'USER' : 'AUTH'));

onMounted(() => authStore.checkAuth());
</script>

<template>
    <header
        class="flex justify-between items-center p-2 sm:px-8 rounded-sm bg-gray-400/90 font-semibold"
    >
        <div class="size-fit">
            <RouterLink to="/" class="text-[0.8em]">LIBRECHAT.JS</RouterLink>
        </div>
        <nav class="flex gap-x-2 text-[1.2em]">
            <RouterLink
                to="/"
                class="active:text-gray-800/50 hover:text-gray-800/50"
                >HOME</RouterLink
            >
            <RouterLink
                :to="route"
                class="active:text-gray-800/50 hover:text-gray-800/50"
                >{{ buttonTitle }}</RouterLink
            >
        </nav>
    </header>
</template>
