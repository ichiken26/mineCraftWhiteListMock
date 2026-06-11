<template>
  <div class="app-shell">
    <Sidebar />
    <main class="main-area">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './Sidebar.vue'
</script>
