<script setup>
import Modal from './Modal.vue';

defineProps({
    active: {
        type: Boolean,
        default: false,
    },
    img: {
        type: String,
        required: true,
    },
});
</script>

<template>
    <Modal :active="active">
        <p class="image is-4by3">
            <img :src="img" alt="Random photo">
        </p>
    </Modal>
</template>
