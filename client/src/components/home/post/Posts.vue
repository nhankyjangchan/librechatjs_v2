<script setup>
import usePostStore from '@/stores/postStore';
import Post from '@/components/home/post/Post.vue';
defineProps(['posts']);
const postStore = usePostStore();
</script>

<template>
    <Post
        v-for="post of posts"
        :onDelete="postStore.deletePost"
        :key="post.id"
        :post="post"
    />
</template>
