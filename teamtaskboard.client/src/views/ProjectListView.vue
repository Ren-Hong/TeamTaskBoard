<script setup>
import { RouterLink } from 'vue-router'
import { projects } from '../data/projects.js'
</script>

<template>
  <section>
    <h1>專案列表</h1>
    <ul>
      <li v-for="project in projects" :key="project.id">
        <RouterLink :to="{ name: 'project-board', params: { projectId: project.id } }">
          {{ project.name }}
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
