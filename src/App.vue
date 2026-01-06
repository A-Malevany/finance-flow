<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import DefaultLayout from './layout/DefaultLayout.vue';
import LoginLayout from './layout/LoginLayout.vue';

const route = useRoute()

const Layout = computed(() => {
  switch (route.meta.layout) {
    case 'LoginLayout':
      return LoginLayout
    default:
      return DefaultLayout
  }
})
</script>

<template>
    <component :is="Layout">
        <router-view />
    </component>
</template>

<style scoped></style>
