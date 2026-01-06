<script setup lang="ts">
import avatar from '@/assets/image/avatar.png'
import IconLogout from '../icons/IconLogout.vue'
</script>

<template>
    <div class="sidebar__user">
        <img :src="avatar" alt="">
        <div class="sidebar__user-inner">
            <strong>
                John Doe
            </strong>
            <span>
                john@company.com
            </span>
        </div>
        <button>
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
