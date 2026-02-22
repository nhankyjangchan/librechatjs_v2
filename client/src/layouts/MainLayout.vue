<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
    <main
        class="flex flex-col sm:w-2/3 lg:w-1/2 mx-auto grow items-center gap-y-2 overflow-y-hidden"
    >
        <RouterView />
    </main>
</template>
