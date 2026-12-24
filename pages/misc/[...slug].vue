<script setup>
const route = useRoute()
const { locale } = useI18n()

const localePath = useLocalePath();

navigateTo(route.path.replace(localePath(route.path, 'en'), localePath(route.path, 'en').replace(/^\/misc/, '/miscellaneous'), locale.code))
</script>

<template>
</template>