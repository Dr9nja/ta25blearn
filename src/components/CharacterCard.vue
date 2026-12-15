<script setup>
defineProps({
    character: {
        type: Object,
        required: true,
    },
});
</script>

<template>
    <article class="card">
        <header class="card-header">
            <p class="card-header-title">{{ character.name }}</p>
        </header>
        <div class="card-image">
            <figure class="image is-square">
                <img :src="character.image" :alt="character.name">
            </figure>
        </div>
        <div class="card-content">
            <table class="table is-fullwidth">
                <tbody>
                    <tr>
                        <th>Status</th>
                        <td>{{ character.status }}</td>
                    </tr>
                    <tr>
                        <th>Species</th>
                        <td>{{ character.species }}</td>
                    </tr>
                    <tr>
                        <th>Gender</th>
                        <td>{{ character.gender }}</td>
                    </tr>
                    <tr>
                        <th>Origin</th>
                        <td>{{ character.origin?.name || 'Unknown' }}</td>
                    </tr>
                    <tr>
                        <th>Location</th>
                        <td>{{ character.location?.name || 'Unknown' }}</td>
                    </tr>
                    <tr>
                        <th>Episodes</th>
                        <td>{{ character.episode?.length || 0 }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </article>
</template>

<style scoped>
.card {
    height: 100%;
    min-width: 0;
}

.card-image {
    overflow: hidden;
}

.card-content {
    padding: 1rem;
}

.table {
    table-layout: fixed;
}

.table th,
.table td {
    overflow-wrap: anywhere;
}

.table th {
    width: 38%;
}
</style>
