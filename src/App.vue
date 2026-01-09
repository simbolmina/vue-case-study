<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { onMounted } from 'vue';
import { useSupportStore } from '@/stores/supportRequests';

const $route = useRoute();
const store = useSupportStore();

onMounted(() => {
  store.loadRequests();
});
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="header-content">
        <h1>🎧 Support Dashboard</h1>
        <nav class="nav">
          <RouterLink to="/">Dashboard</RouterLink>
          <RouterLink to="/needs-attention">⚠️ Needs Attention</RouterLink>
        </nav>
      </div>
    </header>

    <main class="main">
      <RouterView :key="$route.fullPath" />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.header h1 {
  margin: 0;
  font-size: 1.5rem;
  color: white;
  font-weight: 600;
}

.nav {
  display: flex;
  gap: 0.5rem;
}

.nav a {
  color: white;
  text-decoration: none;
  padding: 0.625rem 1.25rem;
  border-radius: 6px;
  transition: all 0.2s;
  font-weight: 500;
  font-size: 0.95rem;
}

.nav a:hover {
  background: rgba(255,255,255,0.15);
  transform: translateY(-1px);
}

.nav a.router-link-active {
  background: rgba(255,255,255,0.25);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.main {
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .nav {
    width: 100%;
  }

  .nav a {
    flex: 1;
    text-align: center;
  }
}
</style>
