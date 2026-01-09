import type { SupportRequest, NeedsAttentionReason } from '@/types';

export function needsAttention(request: SupportRequest): boolean {
  if (request.status === 'Done') return false;

  const reasons = getAttentionReasons(request);
  return reasons.length > 0;
}

export function getAttentionReasons(request: SupportRequest): NeedsAttentionReason[] {
  const reasons: NeedsAttentionReason[] = [];

  // High priority
  if (request.priority === 'High') {
    reasons.push({ type: 'high-priority', label: 'High priority' });
  }

  // Aging request (older than 7 days)
  const createdDate = new Date(request.createdAt);
  const daysSinceCreated = Math.floor(
    (Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (daysSinceCreated > 7) {
    reasons.push({ type: 'aging', label: 'Aging request' });
  }

  // No recent activity (last 3 days)
  const lastActivity = request.lastCommentAt || request.updatedAt;
  const lastActivityDate = new Date(lastActivity);
  const daysSinceActivity = Math.floor(
    (Date.now() - lastActivityDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (daysSinceActivity > 3) {
    reasons.push({ type: 'no-activity', label: 'No recent activity' });
  }

  return reasons;
}
