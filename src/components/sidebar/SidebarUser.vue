<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router'

import avatar from '@/assets/image/avatar.png'
import IconLogout from '../icons/IconLogout.vue'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
    await auth.logoutServer()
    router.push('/login')
}
</script>

<template>
    <div v-if="auth.user" class="sidebar__user">
        <img :src="avatar" alt="">
        <div class="sidebar__user-inner">
            <strong>
                {{ auth.user?.username }}
            </strong>
            <span>
                {{ auth.user?.email }}
            </span>
        </div>
        <button @click="handleLogout">
            <IconLogout />
        </button>
    </div>
</template>

<style scoped lang="scss">
.sidebar__user{
    padding: 16px;
    border-top: 1px solid $color-bg-gray;
    display: flex;
    align-items: center;
    gap: 12px;
    img{
        width: 40px;
        aspect-ratio: 4/4;
        border-radius: 50%;
    }
    &-inner{
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        strong{
            font-weight: 500;
            font-size: 14px;
        }
        span{
            font-size: 12px;
            color: $color-text-gray;
        }
    }
    button{
        margin-left: auto;
    }
}
</style>
