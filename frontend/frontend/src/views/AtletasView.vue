<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api } from '../services/api';
import type { Atleta, Ciudad, CreateAtletaDto, UpdateAtletaDto } from '../types';

const atletas = ref<Atleta[]>([]);
const ciudades = ref<Ciudad[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);


const f = ref<CreateAtletaDto>({
  dni: 0,
  nombre: '',
  tiempo: '',
  posicion: 0,
  ciudadId: 0,
});


const editingId = ref<number | null>(null);
const edit = ref<UpdateAtletaDto>({});


function ciudadIdPorNombre(nombre: string | null | undefined): number | null {
  if (!nombre) return null;
  const c = ciudades.value.find(x => x.nombre === nombre);
  return c ? c.id : null;
}

async function load() {
  loading.value = true;
  error.value = null;
  try {
    const [resAt, resCiud] = await Promise.all([
      api.get<Atleta[]>('/atletas'),
      api.get<Ciudad[]>('/ciudades'),
    ]);
    atletas.value = resAt.data;
    ciudades.value = resCiud.data;
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? e?.message ?? 'Error al cargar';
  } finally {
    loading.value = false;
  }
}

async function crear() {
  error.value = null;


  if (!f.value.nombre.trim()) {
    error.value = 'El nombre es obligatorio';
    return;
  }
  if (!f.value.dni || f.value.dni <= 0) {
    error.value = 'DNI inválido';
    return;
  }
  if (!f.value.posicion || f.value.posicion <= 0) {
    error.value = 'Posición inválida';
    return;
  }
  if (!f.value.ciudadId) {
    error.value = 'Seleccioná una ciudad';
    return;
  }

  try {
    const payload: CreateAtletaDto = {
      dni: Number(f.value.dni),
      nombre: f.value.nombre.trim(),
      tiempo: f.value.tiempo?.trim() || undefined, // string "HH:MM:SS" opcional
      posicion: Number(f.value.posicion),
      ciudadId: Number(f.value.ciudadId),
    };
    const res = await api.post<Atleta>('/atletas', payload);
    atletas.value.push(res.data);

    f.value = { dni: 0, nombre: '', tiempo: '', posicion: 0, ciudadId: 0 };
  } catch (e: any) {
    const msg = e?.response?.data?.message ?? e?.message ?? 'Error al crear';
    error.value = Array.isArray(msg) ? msg.join(', ') : msg;
  }
}

function comenzarEdicion(a: Atleta) {
  editingId.value = a.id;
  edit.value = {
    dni: a.dni,
    nombre: a.nombre,
    tiempo: a.tiempo ?? '',
    posicion: a.posicion,
    ciudadId: ciudadIdPorNombre(a.ciudad) ?? 0, // mapeo por nombre
  };
}

function cancelarEdicion() {
  editingId.value = null;
  edit.value = {};
}

async function guardarEdicion(id: number) {
  try {
    const payload: UpdateAtletaDto = {
      dni: edit.value.dni ? Number(edit.value.dni) : undefined,
      nombre: edit.value.nombre?.toString().trim(),
      tiempo: edit.value.tiempo?.toString().trim() || undefined,
      posicion: edit.value.posicion ? Number(edit.value.posicion) : undefined,
      ciudadId: edit.value.ciudadId ? Number(edit.value.ciudadId) : undefined,
    };
    const res = await api.patch<Atleta>(`/atletas/${id}`, payload);

    
    const idx = atletas.value.findIndex(x => x.id === id);
    if (idx >= 0) atletas.value[idx] = res.data;

    cancelarEdicion();
  } catch (e: any) {
    const msg = e?.response?.data?.message ?? e?.message ?? 'Error al actualizar';
    error.value = Array.isArray(msg) ? msg.join(', ') : msg;
  }
}

async function borrar(id: number) {
  if (!confirm('¿Eliminar atleta?')) return;
  try {
    await api.delete(`/atletas/${id}`);
    atletas.value = atletas.value.filter(a => a.id !== id);
  } catch (e: any) {
    const msg = e?.response?.data?.message ?? e?.message ?? 'No se pudo borrar';
    error.value = Array.isArray(msg) ? msg.join(', ') : msg;
  }
}

onMounted(load);
</script>

<template>
  <main style="max-width: 900px; margin: 2rem auto; font-family: system-ui, sans-serif;">
    <h1>Atletas</h1>

    <section style="margin: 1rem 0; padding: .75rem; border: 1px solid #333; border-radius: 8px;">
      <h3>Nuevo atleta</h3>
      <form @submit.prevent="crear" style="display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: .5rem;">
        <input type="number" v-model.number="f.dni" placeholder="DNI" />
        <input v-model="f.nombre" placeholder="Nombre" />
        <input v-model="f.tiempo" placeholder="Tiempo (HH:MM:SS)" />
        <input type="number" v-model.number="f.posicion" placeholder="Posición" />
        <select v-model.number="f.ciudadId">
          <option :value="0">-- Ciudad --</option>
          <option v-for="c in ciudades" :key="c.id" :value="c.id">{{ c.nombre }}</option>
        </select>
        <button type="submit" style="grid-column: span 5;">Agregar</button>
      </form>
    </section>

    <p v-if="loading">Cargando…</p>
    <p v-if="error" style="color: red;">{{ error }}</p>

    <table v-if="atletas.length" border="1" cellpadding="6" cellspacing="0" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>DNI</th>
          <th>Nombre</th>
          <th>Tiempo</th>
          <th>Posición</th>
          <th>Ciudad</th>
          <th style="width:180px;">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="a in atletas" :key="a.id">
          <td>{{ a.id }}</td>

          <template v-if="editingId === a.id">
            <td><input type="number" v-model.number="edit.dni" /></td>
            <td><input v-model="edit.nombre" /></td>
            <td><input v-model="edit.tiempo" placeholder="HH:MM:SS" /></td>
            <td><input type="number" v-model.number="edit.posicion" /></td>
            <td>
              <select v-model.number="edit.ciudadId">
                <option v-for="c in ciudades" :key="c.id" :value="c.id">{{ c.nombre }}</option>
              </select>
            </td>
            <td>
              <button @click="guardarEdicion(a.id)">Guardar</button>
              <button @click="cancelarEdicion()" style="margin-left:.5rem;">Cancelar</button>
            </td>
          </template>

          <template v-else>
            <td>{{ a.dni }}</td>
            <td>{{ a.nombre }}</td>
            <td>{{ a.tiempo ?? '-' }}</td>
            <td>{{ a.posicion }}</td>
            <td>{{ a.ciudad }}</td>
            <td>
              <button @click="comenzarEdicion(a)">Editar</button>
              <button @click="borrar(a.id)" style="margin-left:.5rem;">Eliminar</button>
            </td>
          </template>
        </tr>
      </tbody>
    </table>

    <p v-else>No hay atletas.</p>
  </main>
</template>
