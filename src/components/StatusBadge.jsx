import { CheckCircle2, Clock, FileSearch, XCircle } from 'lucide-react';

const STATUS_MAP = {
  Approved: {
    className: 'status-approved',
    Icon: CheckCircle2,
  },
  Pending: {
    className: 'status-pending',
    Icon: Clock,
  },
  'Under Review': {
    className: 'status-under-review',
    Icon: FileSearch,
  },
  Rejected: {
    className: 'status-rejected',
    Icon: XCircle,
  },
};

export default function StatusBadge({ status }) {
  const config = STATUS_MAP[status] || STATUS_MAP.Pending;
  const { Icon } = config;

  return (
    <span className={`status-badge ${config.className}`}>
      <Icon size={14} strokeWidth={2.2} />
      <span>{status}</span>
    </span>
  );
}
