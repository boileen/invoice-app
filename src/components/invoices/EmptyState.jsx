import styles from './EmptyState.module.css';
import illustrationEmpty from '../../assets/illustration-empty.png';

const EmptyState = () => {
  return (
    <div className={styles.container}>
      {/* We are using a local image for the megaphone lady */}
      <img 
        src={illustrationEmpty}
        alt="No invoices" 
        className={styles.illustration} 
      />
    </div>
  );
};

export default EmptyState;