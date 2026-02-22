<script setup>
defineProps(['textContent']);
</script>

<template>
    <button
        class="block size-10 sm:size-12 rounded-sm text-center cursor-pointer"
    >
        {{ textContent }}
    </button>
</template>
