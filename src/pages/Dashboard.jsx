import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Dashboard.module.css';
import EmptyImg from '../assets/illustration-empty.png';

const Dashboard = ({ invoices = [], onOpenForm }) => {
  const invoiceCount = invoices.length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h1>Invoices</h1>
          <p className={styles.countText}>
            {invoiceCount === 0 
              ? 'No invoices' 
              : `There are ${invoiceCount} total invoices`}
          </p>
        </div>
        
        <div className={styles.rightHeader}>
          <div className={styles.filterDropdown}>
            <span>Filter by status</span>
            <i className={styles.arrowDown}></i>
          </div>
          
          <button className={styles.newBtn} onClick={onOpenForm}>
            <div className={styles.plusCircle}>
              <span className={styles.plusIcon}></span>
            </div>
            <span className={styles.btnText}>New Invoice</span>
          </button>
        </div>
      </header>

      {invoiceCount === 0 ? (
        <div className={styles.emptyState}>
          <img src={EmptyImg} alt="No invoices" className={styles.emptyImg} />
          
        </div>
      ) : (
        <div className={styles.invoiceList}>
          {invoices.map((invoice) => (
            <Link 
              to={`/invoice/${invoice.id}`} 
              key={invoice.id} 
              className={styles.invoiceCard}
            >
              <span className={styles.id}>
                <span className={styles.hash}>#</span>{invoice.id}
              </span>
              <span className={styles.dueDate}>Due {invoice.paymentDue}</span>
              <span className={styles.clientName}>{invoice.clientName}</span>
              <span className={styles.total}>
                £ {Number(invoice.total).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
              
              <div className={`${styles.statusBadge} ${styles[invoice.status.toLowerCase()]}`}>
                <div className={styles.dot}></div>
                {invoice.status}
              </div>
              
              <i className={styles.arrowRight}></i>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;