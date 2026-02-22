<script setup>
import { computed, onMounted, watch, ref } from 'vue';
import usePostStore from '@/stores/postStore';
import Sidebar from '@/components/home/sidebar/Sidebar.vue';
import Posts from '@/components/home/post/Posts.vue';

const postStore = usePostStore();

const hasPosts = computed(
    () => Array.isArray(postStore.posts) && postStore.posts.length > 0
);

const shouldShowPosts = computed(
    () => hasPosts.value && !postStore.isLoading && !postStore.error
);

watch(
    () => postStore.page,
    async () => await postStore.loadPosts()
);
onMounted(async () => await postStore.loadPosts());
</script>

<template>
    <div class="flex w-full flex-col p-2 overflow-y-scroll">
        <ul v-if="shouldShowPosts" class="flex flex-col gap-y-2 p-1 rounded-sm">
            <Posts :posts="postStore.posts" />
        </ul>
        <p
            v-else-if="postStore.isLoading"
            class="text-[1.5em] mx-auto font-semibold"
        >
            Loading...
        </p>
        <p v-else class="text-[1.5em] mx-auto font-semibold">
            {{ postStore.error || 'No posts found' }}
        </p>
    </div>
    <div class="flex grow"></div>
    <Sidebar />
</template>
