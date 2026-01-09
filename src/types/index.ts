export type Status = 'New' | 'In Progress' | 'Waiting on Customer' | 'Done';
export type Priority = 'Low' | 'Medium' | 'High';

export interface SupportRequest {
  id: string;
  title: string;
  customer: string;
  status: Status;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
  lastCommentAt: string | null;
  tags: string[];
}

export interface Comment {
  id: string;
  requestId: string;
  text: string;
  createdAt: string;
}

export interface NeedsAttentionReason {
  type: 'high-priority' | 'aging' | 'no-activity';
  label: string;
}
