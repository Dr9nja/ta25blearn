<script setup>
import RouterTabs from './components/RouterTabs.vue';
</script>

<template>
    <RouterTabs />
    <div class="container content mt-2">
        <Suspense>
            <RouterView />
            <template #fallback>
                <p class="has-text-centered">Loading page…</p>
            </template>
        </Suspense>
    </div>
</template>
