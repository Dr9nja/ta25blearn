<script setup>
import { computed } from 'vue';

const props = defineProps({
    title: {
        type: String,
        required: true,
    },
    color: {
        type: String,
        default: 'primary',
        validator(value) {
            return [
                'success',
                'warning',
                'danger',
                'info',
                'link',
                'primary',
                'black',
                'dark',
                'light',
                'white',
            ].includes(value);
        },
    },
});

const cssClass = computed(() => `is-${props.color}`);
</script>

<template>
    <article class="message" :class="cssClass">
        <div class="message-header">
            <p>{{ title }}</p>
        </div>
        <div class="message-body">
            <slot />
        </div>
    </article>
</template>
