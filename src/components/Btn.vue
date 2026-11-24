<script setup>
import { computed } from 'vue';

const props = defineProps({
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
                'ghost',
                'text',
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
    <button class="button" :class="cssClass" type="button">
        <slot />
    </button>
</template>
