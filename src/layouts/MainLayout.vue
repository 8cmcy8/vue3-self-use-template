<script setup lang="ts">
import NavbarComponent from '@/components/NavbarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import { templateStore } from '@/stores/template.ts'
const countStore = templateStore()
</script>

<template>
  <div>
    <NavbarComponent />
    <router-view v-for="n in countStore.count" :key="n" />
    <FooterComponent />
  </div>
</template>

<style scoped></style>
