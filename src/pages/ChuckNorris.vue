<script setup>
import { ref } from 'vue';

const jokeUrl = 'https://api.chucknorris.io/jokes/random';
const joke = ref('');
const error = ref('');
const loading = ref(false);
const loadedWith = ref('');

async function loadWithFetch() {
    loading.value = true;
    error.value = '';
    loadedWith.value = '';

    try {
        const response = await fetch(jokeUrl);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        joke.value = data.value;
        loadedWith.value = 'fetch';
    } catch (requestError) {
        error.value = requestError instanceof Error ? requestError.message : String(requestError);
    } finally {
        loading.value = false;
    }
}

function loadWithXhr() {
    loading.value = true;
    error.value = '';
    loadedWith.value = '';

    const request = new XMLHttpRequest();
    request.addEventListener('load', () => {
        try {
            if (request.status < 200 || request.status >= 300) {
                throw new Error(`Request failed with status ${request.status}`);
            }

            const data = JSON.parse(request.responseText);
            joke.value = data.value;
            loadedWith.value = 'XMLHttpRequest';
        } catch (requestError) {
            error.value = requestError instanceof Error ? requestError.message : String(requestError);
        } finally {
            loading.value = false;
        }
    });
    request.addEventListener('error', () => {
        error.value = 'The request could not be completed. Check your connection and try again.';
        loading.value = false;
    });
    request.open('GET', jokeUrl);
    request.send();
}
</script>

<template>
    <h1>Chuck Norris jokes</h1>
    <p>Load a random joke with either XMLHttpRequest or the Fetch API.</p>
    <div class="buttons mt-4">
        <button class="button is-primary" :disabled="loading" @click="loadWithXhr">
            Load with XMLHttpRequest
        </button>
        <button class="button is-info" :disabled="loading" @click="loadWithFetch">
            Load with fetch
        </button>
    </div>

    <p v-if="loading" role="status">Loading a joke…</p>
    <p v-if="error" class="notification is-danger" role="alert">{{ error }}</p>
    <blockquote v-if="joke" class="notification is-light">
        <p>{{ joke }}</p>
        <small v-if="loadedWith">Loaded with {{ loadedWith }}</small>
    </blockquote>
</template>
