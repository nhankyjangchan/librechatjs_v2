<script setup>
import { reactive } from 'vue';
import Button from '@/components/home/sidebar/Button.vue';
import usePostStore from '@/stores/postStore';

const postStore = usePostStore();

const form = reactive({
    title: '',
    body: ''
});

const handleSubmit = async () => {
    await postStore.createPost(form);
    form.title = '';
    form.body = '';
};
</script>

<template>
    <div
        class="block absolute p-2 md:p-4 md:w-2/3 lg:w-1/2 w-[90%] rounded-sm bg-black/20"
    >
        <form
            @submit.prevent="handleSubmit"
            class="flex flex-col gap-y-1 leading-tight text-[0.9em]"
        >
            <textarea
                v-model.trim="form.title"
                placeholder="Title... Max length is 48, min is 4"
                minlength="4"
                maxlength="48"
                rows="3"
                name="title"
                class="block resize-none p-1 border-none outline-none focus:bg-green-200 bg-gray-100 rounded-sm"
            ></textarea>
            <textarea
                v-model.trim="form.body"
                placeholder="Body... Max length is 256, min is 16"
                rows="8"
                minlength="16"
                maxlength="256"
                name="body"
                class="block p-1 border-none outline-none focus:bg-green-200 bg-gray-100 rounded-sm resize-none"
            ></textarea>
            <button
                type="submit"
                :disabled="postStore.isLoading"
                class="mt-2 mx-auto block size-fit bg-green-400 hover:bg-green-600 active:bg-green-600 text-white font-semibold p-2 rounded-sm"
            >
                {{ postStore.isLoading ? 'Loading...' : 'Submit' }}
            </button>
        </form>
        <div
            v-if="postStore.error"
            class="text-center text-red-600 font-semibold"
        >
            {{ postStore.error }}
        </div>
        <div
            v-else-if="postStore.message"
            class="text-center text-green-800 font-semibold"
        >
            {{ postStore.message }}
        </div>
    </div>
</template>
