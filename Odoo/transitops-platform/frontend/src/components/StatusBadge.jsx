const statusStyles = {
  'Available': 'status-available',
  'On Trip': 'status-ontrip',
  'In Shop': 'status-maintenance',
  'Maintenance': 'status-maintenance',
  'Completed': 'status-completed',
  'Pending': 'status-pending',
  'Active': 'status-ontrip',
  'Inactive': 'status-maintenance',
};

const StatusBadge = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`status-badge ${statusStyles[status] || 'status-pending'} ${sizeClasses[size]}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
