import { defineStore } from 'pinia';
import { ref } from 'vue';
import http from '@/utils/httpRequests';
import useAuthStore from '@/stores/authStore';
import router from '@/routing/router';

const usersStore = defineStore('users', () => {
    const isLoading = ref(false);
    const message = ref(null);
    const error = ref(null);
    const authStore = useAuthStore();

    async function registerUser(userData) {
        isLoading.value = true;
        message.value = null;
        error.value = null;

        const isAuth = authStore.checkAuth();
        if (isAuth) return router.push('/');

        try {
            const { username, password } = userData;
            if (!/^[a-zA-Z0-9._-]{4,16}$/.test(username))
                throw new Error(
                    'Username has to fit this schema: ^[a-zA-Z0-9._-]{4,16}$'
                );
            if (!/^[a-zA-Z0-9_!@#$%&?*+=.,:()-]{8,16}$/.test(password))
                throw new Error(
                    'Password has to fit this schema: ^[a-zA-Z0-9_!@#$%&?*+=.,:()-]{8,16}$'
                );

            const response = await http.sendPostRequest('/user', userData);
            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            message.value = data.message;
        } catch (err) {
            error.value = err.message;
        } finally {
            isLoading.value = false;
            setTimeout(() => {
                message.value = null;
                error.value = null;
            }, 4_000);
        }
    }

    async function deleteUser(userId) {
        isLoading.value = true;
        message.value = null;
        error.value = null;

        const isAuth = authStore.checkAuth();
        if (!isAuth) return router.push('/');

        const jwt = localStorage.getItem('jwt');

        try {
            const response = await http.sendDeleteRequest(`/user/${userId}`, {
                headers: { Authorization: `Bearer ${jwt}` }
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message);
            }

            authStore.logout();
        } catch (err) {
            error.value = err.message;
            setTimeout(() => (error.value = null), 4_000);
        } finally {
            isLoading.value = false;
        }
    }

    return {
        isLoading,
        message,
        error,
        registerUser,
        deleteUser
    };
});

export default usersStore;
