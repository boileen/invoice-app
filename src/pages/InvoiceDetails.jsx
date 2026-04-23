import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './InvoiceDetails.module.css';
import DeleteModal from '../components/invoices/DeleteModal';

const InvoiceDetails = ({ invoices, onDelete, onMarkAsPaid, onEdit }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const invoice = invoices.find((inv) => inv.id === id);

  if (!invoice) return <div className={styles.container}>Invoice not found</div>;

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    onDelete(invoice.id);
    setShowDeleteModal(false);
    navigate('/');
  };

  const handleMarkAsPaid = () => {
    onMarkAsPaid(invoice.id);
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate('/')}>
        <i className={styles.arrowLeft}></i>
        Go back
      </button>

      <header className={styles.statusHeader}>
        <div className={styles.statusLeft}>
          <span>Status</span>
          <div className={`${styles.statusBadge} ${styles[invoice.status.toLowerCase()]}`}>
            <div className={styles.dot}></div>
            {invoice.status}
          </div>
        </div>
        <div className={styles.statusRight}>
          <button className={styles.editBtn} onClick={() => onEdit(invoice)}>Edit</button>
          <button className={styles.deleteBtn} onClick={handleDeleteClick}>Delete</button>
          {invoice.status !== 'Paid' && (
            <button className={styles.paidBtn} onClick={handleMarkAsPaid}>
              Mark as Paid
            </button>
          )}
        </div>
      </header>

      <div className={styles.card}>
        <div className={styles.topInfo}>
          <div>
            <h1 className={styles.id}><span>#</span>{invoice.id}</h1>
            <p>{invoice.description}</p>
          </div>
          <div className={styles.senderAddress}>
            <p>{invoice.senderAddress.street}</p>
            <p>{invoice.senderAddress.city}</p>
            <p>{invoice.senderAddress.postCode}</p>
            <p>{invoice.senderAddress.country}</p>
          </div>
        </div>

        <div className={styles.middleInfo}>
          <div className={styles.leftColumn}>
            <div className={styles.dateItem}>
              <p className={styles.label}>Invoice Date</p>
              <h2>{invoice.createdAt}</h2>
            </div>
            <div className={styles.dateItem}>
              <p className={styles.label}>Payment Due</p>
              <h2>{invoice.paymentDue}</h2>
            </div>
          </div>

          <div className={styles.billTo}>
            <p className={styles.label}>Bill To</p>
            <h2>{invoice.clientName}</h2>
            <p>{invoice.clientAddress.street}</p>
            <p>{invoice.clientAddress.city}</p>
            <p>{invoice.clientAddress.postCode}</p>
            <p>{invoice.clientAddress.country}</p>
          </div>

          <div className={styles.sentTo}>
            <p className={styles.label}>Sent to</p>
            <h2>{invoice.clientEmail}</h2>
          </div>
        </div>

        <div className={styles.itemsTable}>
          <div className={styles.tableHead}>
            <span>Item Name</span>
            <span>QTY.</span>
            <span>Price</span>
            <span>Total</span>
          </div>

          {invoice.items.map((item, index) => (
            <div key={index} className={styles.tableRow}>
              <span className={styles.itemName}>{item.name}</span>
              <span className={styles.qty}>{item.quantity}</span>
              <span className={styles.price}>£ {item.price.toFixed(2)}</span>
              <span className={styles.rowTotal}>£ {item.total.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className={styles.grandTotal}>
          <span>Amount Due</span>
          <h1>£ {invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h1>
        </div>
      </div>

      {showDeleteModal && (
        <DeleteModal 
          id={invoice.id}
          onDelete={handleConfirmDelete}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  );
};

export default InvoiceDetails;