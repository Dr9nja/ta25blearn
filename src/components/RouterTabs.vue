<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const pages = computed(() => router.getRoutes()
    .filter(page => page.name)
    .sort((a, b) => {
        if (a.path === '/') return -1;
        if (b.path === '/') return 1;
        return a.path.localeCompare(b.path);
    }));
</script>

<template>
    <div class="tabs is-centered">
        <ul>
            <li
                v-for="page in pages"
                :key="page.path"
                :class="{ 'is-active': page.path === route.path }"
            >
                <RouterLink :to="page.path">{{ page.name }}</RouterLink>
            </li>
        </ul>
    </div>
</template>
