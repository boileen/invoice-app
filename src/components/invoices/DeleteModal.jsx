import styles from './DeleteModal.module.css';

const DeleteModal = ({ id, onDelete, onCancel }) => {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Confirm Deletion</h2>
        <p className={styles.description}>
          Are you sure you want to delete invoice <span>#{id}</span>? 
          This action cannot be undone.
        </p>
        
        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
          <button className={styles.deleteBtn} onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;