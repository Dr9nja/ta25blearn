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
</script>
