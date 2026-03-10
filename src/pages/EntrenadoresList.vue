<script setup lang="ts">

import { ref, onMounted } from "vue"
import { entrenadoresService, type EntrenadorDTO } from "../services/entrenadorServices"

const entrenadores = ref<EntrenadorDTO[]>([])
const loading = ref(false)
const error = ref("")

async function cargarEntrenadores() {
  try {
    loading.value = true
    entrenadores.value = await entrenadoresService.getAll()
    console.log(entrenadores.value) 
  } catch (err) {
    error.value = "Error al cargar entrenadores"
  } finally {
    loading.value = false
  }
}

async function eliminar(id:number){
  if(confirm("¿Eliminar entrenador?")){
    await entrenadoresService.remove(id)
    cargarEntrenadores()
  }
}

onMounted(()=>{
  cargarEntrenadores()
})

</script>

<template>

<div class="container mt-4">

<h2>Entrenadores</h2>

<button class="btn btn-primary mb-3">
Nuevo Entrenador
</button>

<div v-if="loading">
Cargando...
</div>

<div v-if="error" class="alert alert-danger">
{{error}}
</div>

<table v-if="!loading" class="table table-bordered">

<thead class="table-dark">
<tr>
<th>Nombre</th>
<th>Fecha Vencimiento</th>
<th>Saldo</th>
<th>Acciones</th>
</tr>
</thead>

<tbody>

<tr v-for="ent in entrenadores" :key="ent.id">

<td>
{{ent.nombre}} {{ent.apellidosPaterno}} {{ent.apellidosMaterno}}
</td>

<td>
{{ new Date(ent.fechaVencimiento).toLocaleDateString() }}
</td>

<td>
${{ent.saldo}}
</td>

<td>

<button class="btn btn-warning btn-sm me-2">
Editar
</button>

<button
class="btn btn-danger btn-sm"
@click="eliminar(ent.id)"
>
Eliminar
</button>

</td>

</tr>

</tbody>

</table>

</div>

</template>

