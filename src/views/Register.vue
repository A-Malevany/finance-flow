<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

import IconEmail from '@/components/icons/IconEmail.vue';
import IconPassword from '@/components/icons/IconPassword.vue';
import IconClient from '@/components/icons/IconClient.vue';

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const username = ref('')

const error = ref('')

const handleRegister = async () => {
    error.value = ''

    try {
        await auth.register(email.value, password.value, username.value)

        await auth.login(email.value, password.value)

        router.push('/')
    } catch (err: any) {
        console.log('Login error', err.response?.data)

        error.value =
            err.response?.data?.message ||
            err.response?.data?.error?.message ||
            'Registration failed'
    }
}
</script>

<template>
    <form class="register-form" @submit.prevent="handleRegister">
        <div class="form-group">
            <label for="username">Name</label>
            <div class="input-wrapper">
                <IconClient class="icon" />
                <input id="username" type="text" v-model="username" placeholder="Enter your name" />
            </div>
        </div>

        <div class="form-group">
            <label for="username">Email Address</label>
            <div class="input-wrapper">
                <IconEmail class="icon" />
                <input id="username" type="text" v-model="email" placeholder="Enter your email" />
            </div>
        </div>

        <div class="form-group">
            <label for="password">Password</label>
            <div class="input-wrapper">
                <IconPassword class="icon" />
                <input id="password" type="text" v-model="password" placeholder="Enter your password" />
            </div>
        </div>

        <div v-if="error" class="error">{{ error }}</div>

        <button type="submit" :disabled="auth.loading">
            {{ auth.loading ? 'Registration' : 'Sign Up' }}
        </button>
    </form>
</template>

<style scoped lang="scss">
form{
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
    .form-group{
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        label{
            font-weight: 600;
            font-size: 14px;
        }
        .input-wrapper{
            width: 100%;
            position: relative;
            .icon{
                max-width: 18px;
                position: absolute;
                top: 50%;
                left: 16px;
                transform: translate(0%, -50%);
                * {
                    fill: #9CA3AF;
                }
            }
        }
        input{
            appearance: none;
            width: 100%;
            height: 60px;
            border: 2px solid $color-gray;
            border-radius: 12px;
            background: $color-white;
            padding: 18px 18px 18px calc(16px + 18px + (16px - 4px));
            transition: .3s ease;
            //Text
            font-size: 16px;
            color: $color-text;
            &::placeholder{
                font-size: 16px;
                color: #adaebc;
            }
        }
    }
    button{
        width: 100%;
        background: linear-gradient(90deg, #ff6b35 0%, #f97316 100%);
        border-radius: 12px;
        padding: 18px 20px;
        //Text
        font-weight: 600;
        color: $color-white;
        text-align: center;
    }
}
</style>
