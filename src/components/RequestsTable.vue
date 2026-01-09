<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import type { SupportRequest, Status } from '@/types';
import { exportToCSV } from '@/utils/csvExport';

const props = defineProps<{
  requests: SupportRequest[];
}>();

const router = useRouter();

const searchQuery = ref('');
const statusFilter = ref<Status | 'all'>('all');
const sortOrder = ref<'asc' | 'desc'>('desc');

const filteredAndSortedRequests = computed(() => {
  let result = [...props.requests];

  // Search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(req =>
      req.title.toLowerCase().includes(query) ||
      req.customer.toLowerCase().includes(query)
    );
  }

  // Filter by status
  if (statusFilter.value !== 'all') {
    result = result.filter(req => req.status === statusFilter.value);
  }

  // Sort by created date
  result.sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortOrder.value === 'desc' ? dateB - dateA : dateA - dateB;
  });

  return result;
});

const handleRowClick = (request: SupportRequest) => {
  router.push(`/request/${request.id}`);
};

const handleExport = () => {
  exportToCSV(filteredAndSortedRequests.value);
};

const getPriorityClass = (priority: string) => {
  return `priority-${priority.toLowerCase()}`;
};
</script>

<template>
  <div class="requests-table">
    <div class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search by title or customer..."
        class="search-input"
      />

      <select v-model="statusFilter" class="filter-select">
        <option value="all">All Statuses</option>
        <option value="New">New</option>
        <option value="In Progress">In Progress</option>
        <option value="Waiting on Customer">Waiting on Customer</option>
        <option value="Done">Done</option>
      </select>

      <select v-model="sortOrder" class="filter-select">
        <option value="desc">Newest First</option>
        <option value="asc">Oldest First</option>
      </select>

      <button @click="handleExport" class="export-btn">
        📥 Export CSV
      </button>
    </div>

    <div class="table-container">
      <table v-if="filteredAndSortedRequests.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Created</th>
            <th>Tags</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="request in filteredAndSortedRequests"
            :key="request.id"
            @click="handleRowClick(request)"
            class="clickable-row"
          >
            <td>{{ request.id }}</td>
            <td class="title-cell">{{ request.title }}</td>
            <td>{{ request.customer }}</td>
            <td>
              <span class="status-badge">{{ request.status }}</span>
            </td>
            <td>
              <span :class="['priority-badge', getPriorityClass(request.priority)]">
                {{ request.priority }}
              </span>
            </td>
            <td>{{ new Date(request.createdAt).toLocaleDateString() }}</td>
            <td>
              <div class="tags">
                <span v-for="tag in request.tags.slice(0, 2)" :key="tag" class="tag">
                  {{ tag }}
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-else class="empty-state">
        <p>📭 No requests found</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.requests-table {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  overflow: hidden;
}

.filters {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 200px;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.filter-select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
}

.export-btn {
  padding: 0.5rem 1rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

.export-btn:hover {
  background: #35a372;
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  text-align: left;
  padding: 1rem;
  background: #f9f9f9;
  font-weight: 600;
  border-bottom: 2px solid #ddd;
}

td {
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.clickable-row {
  cursor: pointer;
  transition: background 0.2s;
}

.clickable-row:hover {
  background: #f9f9f9;
}

.title-cell {
  font-weight: 500;
  color: #2c3e50;
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  background: #e0e0e0;
}

.priority-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
}

.priority-high {
  background: #ffebee;
  color: #c62828;
}

.priority-medium {
  background: #fff3e0;
  color: #e65100;
}

.priority-low {
  background: #e8f5e9;
  color: #2e7d32;
}

.tags {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}

.tag {
  font-size: 0.75rem;
  padding: 0.125rem 0.5rem;
  background: #f0f0f0;
  border-radius: 8px;
}

.empty-state {
  padding: 3rem;
  text-align: center;
  color: #999;
  font-size: 1.125rem;
}
</style>
