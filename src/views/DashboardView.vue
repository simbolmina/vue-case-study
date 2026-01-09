<script setup lang="ts">
import { computed } from 'vue';
import { useSupportStore } from '@/stores/supportRequests';
import RequestsTable from '@/components/RequestsTable.vue';
import StatusChart from '@/components/StatusChart.vue';

const store = useSupportStore();

const requests = computed(() => store.requests);
const loading = computed(() => store.loading);
const error = computed(() => store.error);

const handleRetry = () => {
  store.loadRequests();
};
</script>

<template>
  <div class="dashboard">
    <h2>Support Requests Dashboard</h2>

    <div v-if="loading" class="loading">
      <p>⏳ Loading requests...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <p>❌ {{ error }}</p>
      <button @click="handleRetry" class="retry-btn">
        🔄 Retry
      </button>
    </div>

    <div v-else>
      <div class="stats">
        <div class="stat-card">
          <h3>{{ requests.length }}</h3>
          <p>Total Requests</p>
        </div>
        <div class="stat-card">
          <h3>{{ requests.filter(r => r.status === 'New').length }}</h3>
          <p>New</p>
        </div>
        <div class="stat-card">
          <h3>{{ requests.filter(r => r.status === 'In Progress').length }}</h3>
          <p>In Progress</p>
        </div>
        <div class="stat-card">
          <h3>{{ requests.filter(r => r.priority === 'High').length }}</h3>
          <p>High Priority</p>
        </div>
      </div>

      <div class="chart-section">
        <StatusChart :requests="requests" />
      </div>

      <div class="table-section">
        <RequestsTable :requests="requests" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard h2 {
  margin-bottom: 1.5rem;
}

.loading, .error-state {
  padding: 3rem;
  text-align: center;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.retry-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.retry-btn:hover {
  background: #35a372;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
}

.stat-card h3 {
  margin: 0;
  font-size: 2rem;
  color: #42b983;
}

.stat-card p {
  margin: 0.5rem 0 0 0;
  color: #666;
}

.chart-section {
  margin-bottom: 2rem;
}
</style>
