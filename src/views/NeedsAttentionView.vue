<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useSupportStore } from '@/stores/supportRequests';
import { needsAttention, getAttentionReasons } from '@/utils/needsAttention';

const store = useSupportStore();
const router = useRouter();

const attentionRequests = computed(() => 
  store.requests.filter(needsAttention)
);

const handleRowClick = (id: string) => {
  router.push(`/request/${id}`);
};
</script>

<template>
  <div class="needs-attention">
    <h2>⚠️ Needs Attention</h2>
    <p class="subtitle">
      Requests that are not done AND (High priority OR older than 7 days OR no activity in 3 days)
    </p>
    
    <div v-if="attentionRequests.length === 0" class="empty-state">
      <p>✅ No requests need attention right now!</p>
    </div>
    
    <div v-else class="attention-list">
      <div
        v-for="request in attentionRequests"
        :key="request.id"
        @click="handleRowClick(request.id)"
        class="attention-card"
      >
        <div class="card-header">
          <h3>{{ request.title }}</h3>
          <span class="request-id">{{ request.id }}</span>
        </div>
        
        <div class="card-info">
          <span><strong>Customer:</strong> {{ request.customer }}</span>
          <span><strong>Status:</strong> {{ request.status }}</span>
          <span><strong>Priority:</strong> {{ request.priority }}</span>
        </div>
        
        <div class="reasons">
          <span
            v-for="reason in getAttentionReasons(request)"
            :key="reason.type"
            :class="['reason-badge', `reason-${reason.type}`]"
          >
            {{ reason.label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.needs-attention h2 {
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #666;
  margin-bottom: 2rem;
  font-size: 0.875rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  font-size: 1.125rem;
}

.attention-list {
  display: grid;
  gap: 1rem;
}

.attention-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.2s;
  border-left: 4px solid #ff9800;
}

.attention-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
}

.card-header h3 {
  margin: 0;
  font-size: 1.125rem;
}

.request-id {
  font-family: monospace;
  color: #666;
  font-size: 0.875rem;
}

.card-info {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  flex-wrap: wrap;
}

.reasons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.reason-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
}

.reason-high-priority {
  background: #ffebee;
  color: #c62828;
}

.reason-aging {
  background: #fff3e0;
  color: #e65100;
}

.reason-no-activity {
  background: #f3e5f5;
  color: #6a1b9a;
}
</style>
