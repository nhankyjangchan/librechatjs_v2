import { defineStore } from 'pinia';
import { ref } from 'vue';
import http from '@/utils/httpRequests';
import router from '@/routing/router';

const authStore = defineStore('auth', () => {
    const isAuth = ref(false);
    const isLoading = ref(false);
    const error = ref(null);

    async function login(userData) {
        isAuth.value = checkAuth();
        isLoading.value = true;
        error.value = null;

        if (isAuth.value) return router.push('/user');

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

            const response = await http.sendPostRequest('/auth', userData);
            const { jwt, user, message } = await response.json();
            if (!response.ok) throw new Error(message);

            const userJsonStr = JSON.stringify(user);

            localStorage.setItem('jwt', jwt);
            localStorage.setItem('user', userJsonStr);

            isAuth.value = true;
            router.push('/user');
        } catch (err) {
            error.value = err.message;
            setTimeout(() => (error.value = null), 4_000);
        } finally {
            isLoading.value = false;
        }
    }

    function logout() {
        localStorage.clear();
        isAuth.value = false;
        router.push('/');
    }

    function checkAuth() {
        isAuth.value = Boolean(
            localStorage.getItem('jwt') && localStorage.getItem('user')
        );
        return isAuth.value;
    }

    return {
        isAuth,
        isLoading,
        error,
        login,
        logout,
        checkAuth
    };
});

export default authStore;
