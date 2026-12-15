<script setup>
defineProps({
    article: {
        type: Object,
        required: true,
    },
});

function formatDate(date) {
    return new Intl.DateTimeFormat(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(date));
}
</script>

<template>
    <article class="card">
        <div class="card-image">
            <figure class="image is-16by9">
                <img v-if="article.image_url" :src="article.image_url" :alt="article.title">
            </figure>
        </div>
        <div class="card-content">
            <p class="title is-5">
                <a :href="article.url" target="_blank" rel="noopener noreferrer">
                    {{ article.title }}
                </a>
            </p>
            <p class="subtitle is-6">{{ article.news_site }}</p>
            <p>{{ article.summary }}</p>
            <time class="is-size-7" :datetime="article.published_at">
                {{ formatDate(article.published_at) }}
            </time>
        </div>
    </article>
</template>

<style scoped>
.card {
    height: 100%;
}

img {
    object-fit: cover;
}
</style>
