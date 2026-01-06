<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<template>
    <h1>
        {{ route.name }}
    </h1>
</template>

<style scoped lang="scss">
h1{
    font-weight: 700;
    font-size: 24px;
}
</style>
