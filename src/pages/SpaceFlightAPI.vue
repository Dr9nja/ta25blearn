<script setup>
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import SpaceFlightArticleCard from '../components/SpaceFlightArticleCard.vue';

const apiUrl = 'https://api.spaceflightnewsapi.net/v4/articles/';
const articles = ref([]);
const count = ref(0);
const nextUrl = ref(null);
const previousUrl = ref(null);
const loading = ref(true);
const error = ref('');
const search = ref('');
const limit = 12;
const offset = ref(0);

const totalPages = computed(() => Math.max(1, Math.ceil(count.value / limit)));
const currentPage = computed(() => Math.floor(offset.value / limit) + 1);

async function getArticles() {
    loading.value = true;
    error.value = '';

    try {
        const params = { limit, offset: offset.value };
        if (search.value.trim()) params.search = search.value.trim();

        const response = await axios.get(apiUrl, { params });
        articles.value = response.data.results;
        count.value = response.data.count;
        nextUrl.value = response.data.next;
        previousUrl.value = response.data.previous;
    } catch (requestError) {
        articles.value = [];
        if (axios.isAxiosError(requestError)) {
            if (requestError.response) {
                error.value = `The API returned status ${requestError.response.status}: ${requestError.response.statusText || 'Request failed'}.`;
            } else {
                error.value = 'The browser could not connect to the API. Check CORS or your network.';
            }
        } else {
            error.value = 'An unexpected error occurred while loading articles.';
        }
    } finally {
        loading.value = false;
    }
}

function next() {
    if (!nextUrl.value) return;
    offset.value += limit;
    getArticles();
}

function prev() {
    if (!previousUrl.value) return;
    offset.value = Math.max(0, offset.value - limit);
    getArticles();
}

function applySearch() {
    offset.value = 0;
    getArticles();
}

onMounted(getArticles);
</script>

<template>
    <h1>Spaceflight News</h1>

    <form class="field has-addons" @submit.prevent="applySearch">
        <div class="control is-expanded">
            <input
                v-model="search"
                class="input"
                type="search"
                placeholder="Search launch and spaceflight news"
                aria-label="Search articles"
            >
        </div>
        <div class="control">
            <button class="button is-info" type="submit" :disabled="loading">Search</button>
        </div>
    </form>

    <p v-if="loading" role="status">Loading articles…</p>
    <p v-if="error" class="notification is-danger" role="alert">{{ error }}</p>
    <p v-if="!loading && !error && articles.length === 0" class="notification is-warning">
        No articles matched this search.
    </p>

    <div v-if="articles.length" class="columns is-multiline">
        <div v-for="article in articles" :key="article.id" class="column is-one-third">
            <SpaceFlightArticleCard :article="article" />
        </div>
    </div>

    <nav v-if="articles.length" class="is-flex is-justify-content-space-between mt-5" aria-label="Article pagination">
        <button
            class="button is-primary"
            type="button"
            :disabled="loading || !previousUrl"
            @click="prev"
        >
            Previous
        </button>
        <span>Page {{ currentPage }} of {{ totalPages }}</span>
        <button
            class="button is-primary"
            type="button"
            :disabled="loading || !nextUrl"
            @click="next"
        >
            Next
        </button>
    </nav>
</template>
