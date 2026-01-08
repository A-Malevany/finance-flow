import { defineStore } from 'pinia'
import api from '@/services/axios'

interface User {
    id: number
    username?: string
    email?: string
}

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('token') as string | null,
        user: null as User | null,
        loading: false,
    }),

    getters: {
        isAuthenticated: (state) => !!state.token,
    },

    actions: {
        async login(email: string, password: string) {
            this.loading = true

            try {
                const res = await api.post('/login', {
                    email,
                    password,
                })

                this.token = res.data.data.token
                localStorage.setItem('token', this.token)

                await this.getUser()
            } catch (error) {
                throw error
            } finally {
                this.loading = false
            }
        },

        async register(email: string, password: string, username: string) {
            try {
                await api.post('/register', {
                    email,
                    password,
                    username
                })
            } catch (err) {
                throw err
            }
        },

        async getUser() {
            if (!this.token) return

            try {
                const res = await api.get('/user')
                this.user = res.data.data
            } catch (err) {
                console.error('get user API error', err)
            }
        },

        async logoutServer() {
            try {
                if (!this.token) return
                await api.post('/logout')
            } catch (err) {
                console.error('Logout API error', err)
            } finally {
                this.logout()
            }
        },

        logout() {
            this.token = null
            this.user = null
            localStorage.removeItem('token')
        },

        restoreSession() {
            const token = localStorage.getItem('token')
            if (token) {
                this.token = token
            }
        },
    },
})
