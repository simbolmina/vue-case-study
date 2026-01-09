<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useSupportStore } from '@/stores/supportRequests';
import type { Status, Priority } from '@/types';

const props = defineProps<{
  id: string;
}>();

const router = useRouter();
const store = useSupportStore();

const request = computed(() =>
  store.requests.find(r => r.id === props.id)
);

const requestComments = computed(() =>
  store.comments.filter(c => c.requestId === props.id)
);

const newComment = ref('');

const handleStatusChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  store.updateRequestStatus(props.id, target.value as Status);
};

const handlePriorityChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  store.updateRequestPriority(props.id, target.value as Priority);
};

const handleAddComment = () => {
  if (newComment.value.trim()) {
    store.addComment(props.id, newComment.value);
    newComment.value = '';
  }
};

const goBack = () => {
  router.back();
};
</script>

<template>
  <div class="request-detail">
    <button @click="goBack" class="back-btn">← Back</button>

    <div v-if="!request" class="not-found">
      <p>Request not found</p>
    </div>

    <div v-else class="detail-content">
      <div class="detail-header">
        <h2>{{ request.title }}</h2>
        <span class="request-id">{{ request.id }}</span>
      </div>

      <div class="detail-grid">
        <div class="detail-card">
          <h3>Information</h3>
          <div class="info-row">
            <strong>Customer:</strong>
            <span>{{ request.customer }}</span>
          </div>
          <div class="info-row">
            <strong>Created:</strong>
            <span>{{ new Date(request.createdAt).toLocaleString() }}</span>
          </div>
          <div class="info-row">
            <strong>Updated:</strong>
            <span>{{ new Date(request.updatedAt).toLocaleString() }}</span>
          </div>
          <div class="info-row">
            <strong>Last Comment:</strong>
            <span>{{ request.lastCommentAt ? new Date(request.lastCommentAt).toLocaleString() : 'Never' }}</span>
          </div>
          <div class="info-row">
            <strong>Tags:</strong>
            <div class="tags">
              <span v-for="tag in request.tags" :key="tag" class="tag">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <div class="detail-card">
          <h3>Status & Priority</h3>
          <div class="form-group">
            <label>Status</label>
            <select
              :value="request.status"
              @change="handleStatusChange"
              class="select-input"
            >
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Waiting on Customer">Waiting on Customer</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div class="form-group">
            <label>Priority</label>
            <select
              :value="request.priority"
              @change="handlePriorityChange"
              class="select-input"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
      </div>

      <div class="detail-card comments-section">
        <h3>Internal Comments</h3>

        <div v-if="requestComments.length > 0" class="comments-list">
          <div v-for="comment in requestComments" :key="comment.id" class="comment">
            <div class="comment-meta">
              {{ new Date(comment.createdAt).toLocaleString() }}
            </div>
            <div class="comment-text">
              {{ comment.text }}
            </div>
          </div>
        </div>

        <div class="add-comment">
          <textarea
            v-model="newComment"
            placeholder="Add an internal comment..."
            rows="3"
            class="comment-textarea"
          />
          <button @click="handleAddComment" class="add-comment-btn">
            Add Comment
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.request-detail {
  max-width: 1000px;
  margin: 0 auto;
}

.back-btn {
  padding: 0.5rem 1rem;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 1rem;
}

.back-btn:hover {
  background: #e0e0e0;
}

.detail-header {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 1.5rem;
}

.detail-header h2 {
  margin: 0 0 0.5rem 0;
}

.request-id {
  color: #666;
  font-family: monospace;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.detail-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.detail-card h3 {
  margin: 0 0 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f0f0f0;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f5f5f5;
  gap: 1rem;
}

.info-row:last-child {
  border-bottom: none;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.select-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.comments-section {
  grid-column: 1 / -1;
}

.comments-list {
  margin-bottom: 1rem;
}

.comment {
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.comment-meta {
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.comment-text {
  color: #333;
}

.add-comment {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.comment-textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  resize: vertical;
  font-family: inherit;
}

.add-comment-btn {
  align-self: flex-start;
  padding: 0.5rem 1rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.add-comment-btn:hover {
  background: #35a372;
}

.tags {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}

.tag {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  background: #f0f0f0;
  border-radius: 8px;
}

.not-found {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 8px;
}
</style>
