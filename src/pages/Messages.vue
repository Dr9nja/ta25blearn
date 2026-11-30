<script setup>
import Message from '../components/Message.vue';
</script>

<template>
    <h1>Messages</h1>
    <Message title="Primary message">
        This message uses the default color.
    </Message>
    <Message title="Success message" color="success">
        Your changes have been saved.
    </Message>
    <Message title="Warning message" color="warning">
        Please review this information before continuing.
    </Message>
    <Message title="Danger message" color="danger">
        Something went wrong.
    </Message>
</template>
