<script setup lang="ts">
import logo from '@/assets/image/logo.svg';
</script>

<template>
    <div class="sidebar__logo">
        <img :src="logo" alt="" />
        FinanceFlow
    </div>
</template>

<style scoped lang="scss">
.sidebar__logo{
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-bottom: 1px solid $color-gray;
    min-height: 73px;
    //Text
    font-weight: 700;
    font-size: 20px;
}
</style>
