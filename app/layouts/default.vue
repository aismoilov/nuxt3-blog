<template>
  <Header />
  <main>
    <slot />
  </main>
  <Footer />
</template>

<script setup lang="ts">
import Header from '~/components/layouts/Header.vue';
import Footer from '~/components/layouts/Footer.vue';
</script>

<style scoped>
main{ max-width:1100px; margin:24px auto; padding:0 16px }
</style>
