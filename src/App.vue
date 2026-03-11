<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="min-h-screen bg-bg-primary">
    <NavBar />
    <main class="pt-20">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.main {
  min-height: 100vh;
}
</style>
