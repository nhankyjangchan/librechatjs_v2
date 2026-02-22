<script setup>
import { computed } from 'vue';

const props = defineProps(['post', 'onDelete']);

const user = computed(() => {
    try {
        const userData = localStorage.getItem('user');
        return userData ? JSON.parse(userData) : undefined;
    } catch (e) {
        console.error('Failed to parse user data:', e);
        return undefined;
    }
});

const canDelete = computed(
    () => user.value?.userId === props.post.ownerId || user.value?.isAdmin
);
</script>

<template>
    <li class="block p-2 sm:p-4 rounded-sm bg-gray-300/50 border">
        <div class="flex flex-col gap-y-1 leading-tight">
            <div name="title" class="p-1 sm:p-3 rounded-sm bg-gray-200/50">
                {{ post.title }}
            </div>
            <div
                name="body"
                class="p-1 sm:p-3 text-wrap overflow-clip rounded-sm bg-gray-200/50"
            >
                {{ post.body }}
            </div>
            <div
                class="flex flex-col items-center text-[0.8em] font-semibold overflow-hidden"
            >
                <div class="w-9/10" name="createdAt">{{ post.createdAt }}</div>
                <div class="w-9/10" name="owner">{{ post.owner }}</div>
            </div>
            <button
                v-if="canDelete"
                @click="onDelete(post.id)"
                class="bg-red-500 mx-auto mt-2 hover:bg-red-600 active:bg-red-600 w-1/2 rounded-sm p-1 sm:p-2 font-semibold cursor-pointer"
            >
                Delete
            </button>
        </div>
    </li>
</template>
