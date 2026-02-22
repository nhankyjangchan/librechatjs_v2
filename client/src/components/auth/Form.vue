<script setup>
import { reactive } from 'vue';

const props = defineProps(['mode', 'onSubmit', 'isLoading']);

const form = reactive({
    username: '',
    password: ''
});

const handleSubmit = async () => {
    await props.onSubmit(form);
    form.username = '';
    form.password = '';
};
</script>

<template>
    <div
        class="flex flex-col items-center gap-y-4 w-fit bg-gray-400/90 rounded-sm px-4 py-2 sm:px-6 sm:py-4 text-gray-800"
    >
        <p
            class="block w-full text-center pb-1 border-b-2 border-b-gray-800/50 font-semibold text-[1.2em]"
        >
            {{ mode === 'login' ? 'Log In' : 'Create Account' }}
        </p>

        <form
            @submit.prevent="handleSubmit"
            class="flex flex-col items-center gap-y-2"
        >
            <input
                v-model.trim="form.username"
                placeholder="Username..."
                class="block p-1 border-none outline-none focus:bg-green-200 bg-gray-100 rounded-sm"
                required
                minlength="4"
                maxlength="16"
                :disabled="isLoading"
            />
            <input
                v-model.trim="form.password"
                placeholder="Password..."
                type="password"
                class="block p-1 border-none outline-none focus:bg-green-200 bg-gray-100 rounded-sm"
                required
                minlength="8"
                maxlength="16"
                :disabled="isLoading"
            />
            <button
                type="submit"
                :disabled="isLoading"
                class="mt-4 sm:mt-8 sm:text-[1.2em] block size-fit bg-green-400 hover:bg-green-600 active:bg-green-600 text-white font-semibold p-2 rounded-sm"
            >
                {{ isLoading ? 'Loading...' : 'Submit' }}
            </button>
        </form>
    </div>
</template>
