<script setup>
import { ref } from 'vue';
import ImgModal from '../components/ImgModal.vue';
import Modal from '../components/Modal.vue';

const firstModalActive = ref(false);
const secondModalActive = ref(false);
const boxModalActive = ref(false);
</script>

<template>
    <div class="buttons">
        <button class="button is-primary" @click="firstModalActive = true">Open first image</button>
        <button class="button is-info" @click="secondModalActive = true">Open second image</button>
        <button class="button is-link" @click="boxModalActive = true">Open box modal</button>
    </div>

    <ImgModal
        :active="firstModalActive"
        img="https://picsum.photos/1280/960?random=1"
        @close="firstModalActive = false"
    />
    <ImgModal
        :active="secondModalActive"
        img="https://picsum.photos/1280/960?random=2"
        @close="secondModalActive = false"
    />
    <Modal :active="boxModalActive" @close="boxModalActive = false">
        <div class="box">
            <h2 class="title is-4">A modal can contain any content</h2>
            <p>This content is provided through the component slot.</p>
        </div>
    </Modal>
</template>
