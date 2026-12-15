<script setup>
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import SpaceFlightArticleCard from '../components/SpaceFlightArticleCard.vue';

const apiUrl = 'https://api.spaceflightnewsapi.net/v4/articles/';
const articles = ref([]);
const count = ref(0);
const nextUrl = ref(null);
const previousUrl = ref(null);
const loading = ref(true);
const error = ref('');
const search = ref('');
const limit = 12;
const offset = ref(0);

const totalPages = computed(() => Math.max(1, Math.ceil(count.value / limit)));
const currentPage = computed(() => Math.floor(offset.value / limit) + 1);
</script>
