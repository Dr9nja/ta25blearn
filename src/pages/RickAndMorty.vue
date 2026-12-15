<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import CharacterCard from '../components/CharacterCard.vue';
import Pagination from '../components/Pagination.vue';

const apiUrl = 'https://rickandmortyapi.com/api/character';
const characters = ref([]);
const info = ref({ count: 0, pages: 0, next: null, prev: null });
const currentPage = ref(1);
const loading = ref(true);
const error = ref('');
const canMakeRequest = ref(true);
const pageCache = new Map();

async function getCharacters(url, page = 1) {
    if (!canMakeRequest.value) return;

    if (pageCache.has(page)) {
        const cached = pageCache.get(page);
        characters.value = cached.results;
        info.value = cached.info;
        currentPage.value = page;
        error.value = '';
        loading.value = false;
        return;
    }

    loading.value = true;
    error.value = '';
    canMakeRequest.value = false;

    try {
        const response = await axios.get(url);
        characters.value = response.data.results;
        info.value = response.data.info;
        currentPage.value = page;
        pageCache.set(page, response.data);

        window.setTimeout(() => {
            canMakeRequest.value = true;
        }, 10_000);
    } catch (requestError) {
        canMakeRequest.value = true;
        if (axios.isAxiosError(requestError)) {
            if (requestError.response) {
                error.value = `The API returned status ${requestError.response.status}.`;
            } else {
                error.value = 'The browser could not connect to the API. Check CORS or your network.';
            }
        } else {
            error.value = 'An unexpected error occurred while loading characters.';
        }
    } finally {
        loading.value = false;
    }
}

function next() {
    if (info.value.next) getCharacters(info.value.next, currentPage.value + 1);
}

function prev() {
    if (info.value.prev) getCharacters(info.value.prev, currentPage.value - 1);
}

function goToPage(page) {
    if (page >= 1 && page <= info.value.pages) {
        getCharacters(`${apiUrl}?page=${page}`, page);
    }
}

onMounted(() => {
    getCharacters(apiUrl);
});
</script>

<template>
    <h1>Rick and Morty characters</h1>

    <p v-if="loading" role="status">Loading characters…</p>
    <p v-if="error" class="notification is-danger" role="alert">{{ error }}</p>

    <div v-if="characters.length" class="columns is-multiline">
        <div
            v-for="character in characters"
            :key="character.id"
            class="column is-one-quarter-desktop is-one-third-tablet is-full-mobile"
        >
            <CharacterCard :character="character" />
        </div>
    </div>

    <Pagination
        v-if="info.pages"
        :pages="info.pages"
        :current="currentPage"
        :disabled="loading || !canMakeRequest"
        @prev="prev"
        @next="next"
        @page="goToPage"
    />
</template>
