<script setup lang="ts"></script>

<template>
  <nav class="nav">
    <RouterLink to="/">Inicio</RouterLink>
    <RouterLink to="/ciudades">Ciudades</RouterLink>
    <RouterLink to="/atletas">Atletas</RouterLink>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
}
a.router-link-active {
  text-decoration: underline;
}
</style>
