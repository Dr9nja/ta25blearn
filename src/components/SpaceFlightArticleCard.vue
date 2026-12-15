<script setup>
defineProps({
    article: {
        type: Object,
        required: true,
    },
});

function formatDate(date) {
    return new Intl.DateTimeFormat(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(date));
}
</script>
