import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { SupportRequest, Comment, Status, Priority } from '@/types';
import supportData from '@/data.json';

export const useSupportStore = defineStore('support', () => {
  const requests = ref<SupportRequest[]>([]);
  const comments = ref<Comment[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const allRequests = computed(() => requests.value);

  const loadRequests = () => {
    loading.value = true;
    error.value = null;

    try {
      setTimeout(() => {
        requests.value = supportData.supportRequests as SupportRequest[];
        loadFromLocalStorage();
        loading.value = false;
      }, 500);
    } catch {
      error.value = 'Failed to load requests';
      loading.value = false;
    }
  };

  const updateRequestStatus = (id: string, status: Status) => {
    const request = requests.value.find(r => r.id === id);
    if (request) {
      request.status = status;
      request.updatedAt = new Date().toISOString();
      saveToLocalStorage();
    }
  };

  const updateRequestPriority = (id: string, priority: Priority) => {
    const request = requests.value.find(r => r.id === id);
    if (request) {
      request.priority = priority;
      request.updatedAt = new Date().toISOString();
      saveToLocalStorage();
    }
  };

  const addComment = (requestId: string, text: string) => {
    const comment: Comment = {
      id: `comment-${Date.now()}`,
      requestId,
      text,
      createdAt: new Date().toISOString()
    };
    comments.value.push(comment);

    const request = requests.value.find(r => r.id === requestId);
    if (request) {
      request.lastCommentAt = comment.createdAt;
      request.updatedAt = comment.createdAt;
    }
    saveToLocalStorage();
  };

  const saveToLocalStorage = () => {
    localStorage.setItem('support-requests', JSON.stringify(requests.value));
    localStorage.setItem('support-comments', JSON.stringify(comments.value));
  };

  const loadFromLocalStorage = () => {
    const stored = localStorage.getItem('support-requests');
    const storedComments = localStorage.getItem('support-comments');

    if (stored) {
      requests.value = JSON.parse(stored);
    }
    if (storedComments) {
      comments.value = JSON.parse(storedComments);
    }
  };

  return {
    requests,
    comments,
    loading,
    error,
    allRequests,
    loadRequests,
    updateRequestStatus,
    updateRequestPriority,
    addComment
  };
});
