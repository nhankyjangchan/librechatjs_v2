import { defineStore } from 'pinia';
import { ref } from 'vue';
import http from '@/utils/httpRequests';
import useAuthStore from './authStore';
import router from '@/routing/router';

const postsStore = defineStore('posts', () => {
    const posts = ref([]);
    const page = ref(0);
    const isLoading = ref(false);
    const message = ref(null);
    const error = ref(null);
    const authStore = useAuthStore();

    async function loadPosts() {
        isLoading.value = true;
        message.value = null;
        error.value = null;

        try {
            const response = await http.sendGetRequest(`/post/${page.value}`);
            if (!response.ok) throw new Error(response.statusText);

            const data = await response.json();
            posts.value = data.posts;
        } catch (err) {
            error.value = err.message;
            posts.value = [];
        } finally {
            isLoading.value = false;
        }
    }

    async function createPost({ title, body }) {
        isLoading.value = true;
        message.value = null;
        error.value = null;

        const isAuth = authStore.checkAuth();
        if (!isAuth) return router.push('/');

        const jwt = localStorage.getItem('jwt');
        const user = localStorage.getItem('user');

        try {
            if (!/^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]{4,48}/.test(title))
                throw new Error(
                    'Title has to fit this schema: ^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]{4,48}'
                );
            if (!/^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]{16,256}/.test(body))
                throw new Error(
                    'Body has to fit this schema: ^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]{16,256}'
                );

            const userJson = JSON.parse(user);
            const response = await http.sendPostRequest(
                '/post',
                {
                    title,
                    body,
                    owner: userJson.username,
                    ownerId: userJson.userId
                },
                { Authorization: `Bearer ${jwt}` }
            );

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            message.value = data.message;
            await loadPosts();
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

    async function deletePost(postId) {
        isLoading.value = true;
        message.value = null;
        error.value = null;

        const isAuth = authStore.checkAuth();
        if (!isAuth) return router.push('/');

        const jwt = localStorage.getItem('jwt');

        try {
            const response = await http.sendDeleteRequest(`/post/${postId}`, {
                headers: { Authorization: `Bearer ${jwt}` }
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            message.value = data.message;
            page.value = 0;
        } catch (err) {
            error.value = err.message;
            await loadPosts();
        } finally {
            isLoading.value = false;
            setTimeout(() => {
                message.value = null;
                error.value = null;
            }, 4_000);
        }
    }

    return {
        posts,
        page,
        isLoading,
        message,
        error,
        loadPosts,
        createPost,
        deletePost
    };
});

export default postsStore;
