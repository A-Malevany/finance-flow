<script setup lang="ts">
import IconDashboard from '@/components/icons/IconDashboard.vue'
import IconClient from '../icons/IconClient.vue'
import IconProjects from '../icons/IconProjects.vue'
import IconTime from '../icons/IconTime.vue'
import IconCurrency from '../icons/IconCurrency.vue'
import IconAnalytics from '../icons/IconAnalytics.vue'
import IconSettings from '../icons/IconSettings.vue'

const links = [
    {title: 'Dashboard', url: '/', icon: IconDashboard},
    {title: 'Clients', url: '/clients', icon: IconClient},
    {title: 'Projects', url: '/projects', icon: IconProjects},
    {title: 'Time Tracking', url: '/time-tracking', icon: IconTime},
    {title: 'Income', url: '/income', icon: IconCurrency},
    {title: 'Analytics', url: '/analytics', icon: IconAnalytics},
    {title: 'Settings', url: '/settings', icon: IconSettings},
]
</script>

<template>
    <nav>
        <ul>
            <li v-for="link in links" :key="link.url">
                <RouterLink :to="link.url" activeClass="active">
                    <component
                        v-if="link.icon"
                        :is="link.icon"
                    />
                    {{ link.title }}
                </RouterLink>
            </li>
        </ul>
    </nav>
</template>

<style scoped lang="scss">
nav{
    padding: 16px;
    margin-bottom: auto;
    ul{
        display: flex;
        flex-direction: column;
        gap: 8px;
        li{
            a{
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px 16px;
                transition: .3s ease;
                border-left: 4px solid transparent;
                //Text
                line-height: 1.5;
                letter-spacing: -0.03em;
                svg{
                    flex-shrink: 0;
                }
                &.active{
                    border-radius: 8px;
                    border-left: 4px solid #ff6b35;
                    background: linear-gradient(90deg, rgba(255, 184, 0, 0.1) 0%, rgba(255, 107, 53, 0.1) 100%);
                    svg * {
                        fill: $color-primary !important;
                    }
                }
            }
        }
    }
}
</style>
