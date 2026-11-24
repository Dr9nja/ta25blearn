<script setup>
defineProps({
    active: {
        type: Boolean,
        default: false,
    },
});

defineEmits(['close']);
</script>

<template>
    <div
        class="modal"
        :class="{ 'is-active': active }"
        role="dialog"
        aria-modal="true"
    >
        <div class="modal-background" @click="$emit('close')"></div>
        <div class="modal-content">
            <slot />
        </div>
        <button
            class="modal-close is-large"
            type="button"
            aria-label="Close modal"
            @click="$emit('close')"
        />
    </div>
</template>
