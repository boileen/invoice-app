import { Link } from 'react-router-dom';
import styles from './InvoiceCard.module.css';

const InvoiceCard = ({ invoice }) => {
  return (
    <Link to={`/invoice/${invoice.id}`} className={styles.card}>
      <span className={styles.id}><span>#</span>{invoice.id}</span>
      <span className={styles.date}>Due {invoice.paymentDue}</span>
      <span className={styles.name}>{invoice.clientName}</span>
      <span className={styles.total}>£ {invoice.total.toLocaleString('en-GB', { minimumFractionDigits: 2 })}</span>
      <div className={`${styles.status} ${styles[invoice.status]}`}>
        <div className={styles.dot}></div>
        {invoice.status}
      </div>
      <div className={styles.arrow}>
        <svg width="7" height="10" xmlns="http://www.w3.org/2000/svg"><path d="M1 1l4 4-4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" fillRule="evenodd"/></svg>
      </div>
    </Link>
  );
};

export default InvoiceCard;