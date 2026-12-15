<script setup>
import { computed } from 'vue';

const props = defineProps({
    pages: {
        type: Number,
        default: 0,
    },
    current: {
        type: Number,
        default: 1,
    },
    disabled: {
        type: Boolean,
        default: false,
    },
});

defineEmits(['prev', 'next', 'page']);

const links = computed(() => {
    if (props.pages <= 1) return [];

    const pageNumbers = new Set([1, props.pages]);
    for (let page = 1; page <= Math.min(3, props.pages); page++) pageNumbers.add(page);
    for (let page = props.pages - 2; page <= props.pages; page++) {
        if (page >= 1) pageNumbers.add(page);
    }
    for (let page = props.current - 2; page <= props.current + 2; page++) {
        if (page >= 1 && page <= props.pages) pageNumbers.add(page);
    }

    const sorted = [...pageNumbers].sort((a, b) => a - b);
    const result = [];
    sorted.forEach((page, index) => {
        if (index > 0 && page - sorted[index - 1] > 1) result.push('...');
        result.push(page);
    });
    return result;
});
</script>

<template>
    <nav class="pagination is-centered" role="navigation" aria-label="Pagination">
        <button
            class="pagination-previous"
            type="button"
            :class="{ 'is-loading': disabled }"
            :disabled="disabled || current <= 1"
            @click="$emit('prev')"
        >
            Previous
        </button>
        <button
            class="pagination-next"
            type="button"
            :class="{ 'is-loading': disabled }"
            :disabled="disabled || current >= pages"
            @click="$emit('next')"
        >
            Next page
        </button>

        <ul v-if="links.length" class="pagination-list">
            <li v-for="(link, index) in links" :key="`${link}-${index}`">
                <span v-if="link === '...'" class="pagination-ellipsis">&hellip;</span>
                <button
                    v-else
                    type="button"
                    class="pagination-link"
                    :class="{ 'is-current': link === current }"
                    :disabled="disabled"
                    :aria-label="`Go to page ${link}`"
                    :aria-current="link === current ? 'page' : undefined"
                    @click="$emit('page', link)"
                >
                    {{ link }}
                </button>
            </li>
        </ul>
    </nav>
</template>
