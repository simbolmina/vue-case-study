<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
  router.push('/');
};
</script>

<template>
  <div class="not-found">
    <div class="content">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      
      <div class="actions">
        <button @click="goHome" class="primary-btn">
          🏠 Go to Dashboard
        </button>
        <button @click="router.back()" class="secondary-btn">
          ← Go Back
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: 2rem;
}

.content {
  text-align: center;
  max-width: 500px;
}

.content h1 {
  font-size: 6rem;
  margin: 0;
  color: #42b983;
  font-weight: bold;
}

.content h2 {
  font-size: 2rem;
  margin: 1rem 0;
  color: #2c3e50;
}

.content p {
  color: #666;
  font-size: 1.125rem;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.primary-btn, .secondary-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.primary-btn {
  background: #42b983;
  color: white;
}

.primary-btn:hover {
  background: #35a372;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
}

.secondary-btn {
  background: #f5f5f5;
  color: #2c3e50;
  border: 1px solid #ddd;
}

.secondary-btn:hover {
  background: #e0e0e0;
}
</style>
