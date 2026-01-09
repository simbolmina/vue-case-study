import type { SupportRequest } from '@/types';

export function exportToCSV(requests: SupportRequest[], filename = 'support-requests.csv') {
  // Convert to CSV format
  const headers = ['ID', 'Title', 'Customer', 'Status', 'Priority', 'Created', 'Updated', 'Tags'];
  const rows = requests.map(req => [
    req.id,
    `"${req.title.replace(/"/g, '""')}"`, // Escape quotes
    `"${req.customer.replace(/"/g, '""')}"`,
    req.status,
    req.priority,
    new Date(req.createdAt).toLocaleDateString(),
    new Date(req.updatedAt).toLocaleDateString(),
    `"${req.tags.join(', ')}"`
  ]);

  const csv = [headers, ...rows].map(row => row.join(',')).join('\n');

  // Download
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}
