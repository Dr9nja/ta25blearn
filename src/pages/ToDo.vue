<script setup>
import { computed, ref } from 'vue';
import ItemList from '../components/ItemList.vue';

let i = 1;
const message = ref('');
const importance = ref('medium');
const items = ref([
    { id: i++, text: 'Apple', isDone: false, importance: 'high' },
    { id: i++, text: 'Pineapple', isDone: true, importance: 'low' },
    { id: i++, text: 'Grape', isDone: false, importance: 'medium' },
    { id: i++, text: 'Green Apple', isDone: true, importance: 'high' },
]);

const importanceOrder = { high: 3, medium: 2, low: 1 };

function sortByImportance(list) {
    return [...list].sort((a, b) => importanceOrder[b.importance] - importanceOrder[a.importance]);
}

function add() {
    const text = message.value.trim();
    if (text) {
        items.value.push({
            id: i++,
            text,
            isDone: false,
            importance: importance.value,
        });
    }
    message.value = '';
}

const sortedItems = computed(() => sortByImportance(items.value));
const doneItems = computed(() => sortByImportance(items.value.filter(item => item.isDone)));
const toDoItems = computed(() => sortByImportance(items.value.filter(item => !item.isDone)));
</script>

<template>
    <div class="field has-addons">
        <div class="control is-expanded">
            <input
                v-model="message"
                class="input"
                type="text"
                placeholder="Add item"
                @keydown.enter="add"
            >
        </div>
        <div class="control">
            <div class="select">
                <select v-model="importance" aria-label="Importance">
                    <option value="high">High | !!!</option>
                    <option value="medium">Medium | !!</option>
                    <option value="low">Low | !</option>
                </select>
            </div>
        </div>
        <div class="control">
            <button class="button is-info" @click="add">Add</button>
        </div>
    </div>

    <ItemList :items="sortedItems" title="All Items" />
    <ItemList :items="doneItems" title="Done Items" />
    <ItemList :items="toDoItems" title="To Do" />
</template>
