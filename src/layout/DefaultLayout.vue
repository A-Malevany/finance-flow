<script setup lang="ts">
import SidebarLogo from '@/components/sidebar/SidebarLogo.vue';
import SidebarNavigation from '@/components/sidebar/SidebarNavigation.vue';
import SidebarUser from '@/components/sidebar/SidebarUser.vue';

import HeaderTitle from '@/components/header/HeaderTitle.vue';
import HeaderNotice from '@/components/header/HeaderNotice.vue';
</script>

<template>
    <div class="layout">
        <aside class="sidebar">
            <SidebarLogo />
            <SidebarNavigation />
            <SidebarUser />
        </aside>

        <div class="layout-body">
            <header class="header">
                <HeaderTitle />
                <HeaderNotice />
            </header>
            <main class="main">
                <slot />
            </main>
        </div>
    </div>
</template>

<style scoped lang="scss">
    .layout{
		display: flex;
		height: 100dvh;
	}

    .sidebar{
        min-width: 260px;
        background: $color-white;
        border-right: 1px solid $color-gray;
        box-shadow: 0 10px 15px 0 rgba(0, 0, 0, 0.1), 0 4px 6px 0 rgba(0, 0, 0, 0.1);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

	.layout-body{
		flex: 1 1 auto;
	}

    .header{
        padding: 20px 32px;
        background: $color-white;
        border-bottom: 1px solid $color-gray;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 73px;
    }
</style>
