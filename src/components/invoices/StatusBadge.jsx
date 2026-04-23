import React from 'react';
import styles from './StatusBadge.module.css';

const StatusBadge = ({ status }) => {
  if (!status) return null;
  
  const statusClass = styles[status.toLowerCase()];

  return (
    <div className={`${styles.badge} ${statusClass}`}>
      <div className={styles.dot}></div>
      {status}
    </div>
  );
};

export default StatusBadge;