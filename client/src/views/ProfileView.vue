<script setup>
import { computed } from 'vue';
import useAuthStore from '@/stores/authStore';
import useUserStore from '@/stores/userStore';

const authStore = useAuthStore();
const userStore = useUserStore();

const user = computed(() => {
    try {
        const userData = localStorage.getItem('user');
        return userData ? JSON.parse(userData) : undefined;
    } catch (e) {
        console.error('Failed to parse user data:', e);
        return undefined;
    }
});
</script>

<template>
    <div
        class="bg-gray-400/70 p-2 sm:p-4 flex flex-col gap-y-2 items-center rounded-sm"
    >
        <p class="text-[1.2em] font-semibold">Your account</p>
        <form
            @submit.prevent="userStore.deleteUser(user.userId)"
            class="flex flex-col items-center gap-y-2 sm:gap-y-4"
        >
            <input
                class="bg-white p-2 rounded-sm"
                type="text"
                maxlength="16"
                :value="user?.username"
                disabled
            />
            <input
                class="bg-red-500 mt-4 sm:mt-8 hover:bg-red-600 active:bg-red-600 w-1/2 rounded-sm p-2 font-semibold"
                type="submit"
                value="Delete"
            />
            <input
                class="bg-yellow-300 hover:bg-yellow-400 active:bg-yellow-400 w-1/2 rounded-sm p-2 font-semibold"
                type="button"
                @click="authStore.logout"
                value="Log Out"
            />
        </form>
    </div>
</template>
