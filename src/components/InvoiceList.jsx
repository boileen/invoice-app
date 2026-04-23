import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './InvoiceList.module.css';
import StatusBadge from './invoices/StatusBadge';
import EmptyState from './invoices/EmptyState';

// Paths to assets (stepping out of components to src, then into assets)
import arrowDown from '../assets/icon-arrow-down.png';
import arrowRight from '../assets/icon-arrow-right.png';

const InvoiceList = ({ invoices, onOpenForm }) => {
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('All');

  const statuses = ['All', 'Draft', 'Pending', 'Paid'];

  const handleFilterChange = (status) => {
    // Toggle: if same status is clicked, select 'All'; otherwise select new status
    setSelectedStatus(selectedStatus === status ? 'All' : status);
    setIsFilterOpen(false);
  };

  const filteredInvoices = selectedStatus === 'All'
    ? invoices
    : invoices.filter((inv) => inv.status === selectedStatus);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Invoices</h1>
          <p className={styles.subtext}>
            {filteredInvoices.length === 0 
              ? 'No invoices' 
              : `There are ${filteredInvoices.length} total invoices`}
          </p>
        </div>

        <div className={styles.headerRight}>
          <div className={styles.filterWrapper}>
            <div 
              className={styles.filterTrigger} 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <span className={styles.filterText}>
                Filter <span className={styles.hideMobile}>by status</span>
              </span>
              <img 
                src={arrowRight} 
                alt="" 
                className={`${styles.arrowDownPng} ${isFilterOpen ? styles.arrowRotate : ''}`} 
              />
            </div>

            {isFilterOpen && (
              <div className={styles.dropdown}>
                {statuses.map((status) => (
                  <label key={status} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedStatus === status}
                      onChange={() => handleFilterChange(status)}
                    />
                    <span className={styles.customCheck}></span>
                    {status === 'All' ? 'All Invoices' : status}
                  </label>
                ))}
              </div>
            )}
          </div>

          <button className={styles.newInvoiceBtn} onClick={onOpenForm}>
            <div className={styles.plusCircle}>
              <span style={{ fontSize: '24px', color: '#7C5DFA', fontWeight: 'bold', lineHeight: '1' }}>+</span>
            </div>
            <span>New <span className={styles.hideMobile}>Invoice</span></span>
          </button>
        </div>
      </header>

      <div className={styles.list}>
        {filteredInvoices.length === 0 ? (
          <EmptyState />
        ) : (
          filteredInvoices.map((invoice) => (
            <div 
              key={invoice.id} 
              className={styles.invoiceCard}
              onClick={() => navigate(`/invoice/${invoice.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.cardLeft}>
                <span className={styles.id}><span>#</span>{invoice.id}</span>
                <span className={styles.date}>Due {invoice.paymentDue}</span>
                <span className={styles.name}>{invoice.clientName}</span>
              </div>
              <div className={styles.cardRight}>
                <span className={styles.total}>£ {invoice.total.toFixed(2)}</span>
                <div className={styles.badgeContainer}>
                  <StatusBadge status={invoice.status} />
                </div>
                <img src={arrowDown} className={styles.arrowRightPng} alt="" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InvoiceList;