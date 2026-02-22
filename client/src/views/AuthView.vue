<script setup>
import { ref } from 'vue';
import Form from '@/components/auth/Form.vue';
import useAuthStore from '@/stores/authStore';
import useUserStore from '@/stores/userStore';

const authStore = useAuthStore();
const userStore = useUserStore();
const mode = ref('login');

const toggleMode = () => {
    mode.value = mode.value === 'login' ? 'register' : 'login';
};

const handleSubmit = async (userData) => {
    if (mode.value === 'register') {
        await userStore.registerUser(userData);
    } else {
        await authStore.login(userData);
    }
};
</script>

<template>
    <div class="flex flex-col items-center justify-between w-full h-full">
        <Form
            :mode="mode"
            :onSubmit="handleSubmit"
            :isLoading="
                mode === 'login' ? authStore.isLoading : userStore.isLoading
            "
        />
        <div
            v-if="authStore.error"
            class="text-center text-red-600 font-semibold"
        >
            {{ authStore.error }}
        </div>
        <div
            v-else-if="userStore.error"
            class="text-center text-red-600 font-semibold"
        >
            {{ userStore.error }}
        </div>
        <div
            v-else-if="userStore.message"
            class="text-center text-green-800 font-semibold"
        >
            {{ userStore.message }}
        </div>
        <button
            class="block w-1/2 p-2 sm:my-2 rounded-sm bg-yellow-300 text-black font-semibold active:bg-yellow-500 hover:bg-yellow-500"
            :title="`Switch to ${mode === 'login' ? 'register' : 'login'}`"
            @click="toggleMode"
        >
            {{ mode === 'login' ? 'Register' : 'Log in' }}
        </button>
    </div>
</template>
