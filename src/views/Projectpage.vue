<script>
    import {projects} from '../data/project.js'
</script>

<template>
  <nav class="nav">
    <router-link to="/" class="link">Home Page</router-link>
    <router-link to="/about" class="link">About Page</router-link>
    <router-link to="/project" class="link">Project Page</router-link>
  </nav>
  <div>
    <h1>Welcome to our project</h1>
    <li v-for="project in projects" :key="project.id">
        <router-link to="`/project/${project.id}`">
            {{ project.title }}
        </router-link>
    </li>
  </div>
  <router-view />
</template>

<style scoped>
.nav {
  background: teal;
  padding: 12px 20px;
}

.link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  margin-right: 15px;
}

.link:hover {
  text-decoration: underline;
}
</style>