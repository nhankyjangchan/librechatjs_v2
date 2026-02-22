<script setup>
import { ref } from 'vue';
import Button from '@/components/home/sidebar/Button.vue';
import CreatePostForm from '@/components/home/sidebar/CreatePostForm.vue';
import useAuthStore from '@/stores/authStore';
import usePostStore from '@/stores/postStore';

const authStore = useAuthStore();
const postsStore = usePostStore();
const isLoading = ref(false);

function next() {
    isLoading.value = true;
    postsStore.page += 16;
    setTimeout(() => (isLoading.value = false), 1_000);
}

function prev() {
    isLoading.value = true;
    postsStore.page -= 16;
    setTimeout(() => (isLoading.value = false), 1_000);
}

const showCreateFrom = ref(false);
</script>

<template>
    <div class="flex gap-x-2 text-[1.5em] font-semibold text-white">
        <Button
            v-if="postsStore.page >= 16"
            @click="prev"
            :disabled="isLoading"
            title="Go to previous page"
            textContent="P"
            class="active:bg-blue-600 hover:bg-blue-600"
            :class="isLoading ? 'bg-yellow-400' : 'bg-blue-400'"
        />
        <Button
            v-if="authStore.checkAuth()"
            @click="showCreateFrom = !showCreateFrom"
            title="Create post"
            textContent="+"
            class="bg-green-400 active:bg-green-600 hover:bg-green-600"
        />
        <Button
            v-if="postsStore.posts.length > 16"
            @click="next"
            :disabled="isLoading"
            title="Go to new page"
            textContent="N"
            class="active:bg-blue-600 hover:bg-blue-600"
            :class="isLoading ? 'bg-yellow-400' : 'bg-blue-400'"
        />
    </div>
    <CreatePostForm v-if="showCreateFrom" />
</template>
