<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api } from '../services/api';
import type { Ciudad, CreateCiudadDto } from '../types';

const ciudades = ref<Ciudad[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);


const nombre = ref<string>('');

async function load() {
  loading.value = true;
  error.value = null;
  try {
    const res = await api.get<Ciudad[]>('/ciudades');
    ciudades.value = res.data;
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Error al cargar';
  } finally {
    loading.value = false;
  }
}

async function crearCiudad() {
  if (!nombre.value.trim()) return;
  error.value = null;
  try {
    const dto: CreateCiudadDto = { nombre: nombre.value.trim() };
    const res = await api.post<Ciudad>('/ciudades', dto);
    ciudades.value.push(res.data);
    nombre.value = '';
  } catch (e: any) {
   
    const msg = e?.response?.data?.message ?? e?.message ?? 'Error al crear';
    error.value = Array.isArray(msg) ? msg.join(', ') : msg;
  }
}

async function borrarCiudad(id: number) {
  error.value = null;
  try {
    await api.delete(`/ciudades/${id}`);
    ciudades.value = ciudades.value.filter(c => c.id !== id);
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'No se pudo borrar';
  }
}

onMounted(load);
</script>

<template>
  <main style="max-width: 720px; margin: 2rem auto; font-family: system-ui, sans-serif;">
    <h1>Ciudades</h1>

    <form @submit.prevent="crearCiudad" style="margin: 1rem 0;">
      <input v-model="nombre" placeholder="Nueva ciudad..." />
      <button type="submit">Agregar</button>
    </form>

    <p v-if="loading">Cargando...</p>
    <p v-if="error" style="color: red;">{{ error }}</p>

    <ul v-if="ciudades.length">
      <li v-for="c in ciudades" :key="c.id">
        {{ c.id }} — {{ c.nombre }}
        <button @click="borrarCiudad(c.id)" style="margin-left: .5rem;">Eliminar</button>
      </li>
    </ul>
    <p v-else>No hay ciudades.</p>
  </main>
</template>
