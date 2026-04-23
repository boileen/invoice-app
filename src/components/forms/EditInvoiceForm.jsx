import styles from './EditInvoiceForm.module.css';

const EditInvoiceForm = ({ invoice, onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h1 className={styles.title}>Edit <span>#</span>{invoice.id}</h1>

        <form className={styles.formContent}>
          {/* --- BILL FROM --- */}
          <section>
            <h4 className={styles.sectionTitle}>Bill From</h4>
            <div className={styles.formGroup}>
              <label>Street Address</label>
              <input type="text" defaultValue={invoice.senderAddress.street} />
            </div>
            <div className={styles.row}>
              <div className={styles.formGroup}><label>City</label><input type="text" defaultValue={invoice.senderAddress.city} /></div>
              <div className={styles.formGroup}><label>Post Code</label><input type="text" defaultValue={invoice.senderAddress.postCode} /></div>
              <div className={styles.formGroup}><label>Country</label><input type="text" defaultValue={invoice.senderAddress.country} /></div>
            </div>
          </section>

          {/* --- BILL TO --- */}
          <section>
            <h4 className={styles.sectionTitle}>Bill To</h4>
            <div className={styles.formGroup}><label>Client's Name</label><input type="text" defaultValue={invoice.clientName} /></div>
            <div className={styles.formGroup}><label>Client's Email</label><input type="email" defaultValue={invoice.clientEmail} /></div>
            <div className={styles.formGroup}><label>Street Address</label><input type="text" defaultValue={invoice.clientAddress.street} /></div>
            <div className={styles.row}>
              <div className={styles.formGroup}><label>City</label><input type="text" defaultValue={invoice.clientAddress.city} /></div>
              <div className={styles.formGroup}><label>Post Code</label><input type="text" defaultValue={invoice.clientAddress.postCode} /></div>
              <div className={styles.formGroup}><label>Country</label><input type="text" defaultValue={invoice.clientAddress.country} /></div>
            </div>
          </section>

          {/* --- INVOICE DETAILS --- */}
          <section>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Invoice Date</label>
                <input type="date" defaultValue={invoice.createdAt} />
              </div>
              <div className={styles.formGroup}>
                <label>Payment Terms</label>
                <select className={styles.select} defaultValue="30">
                  <option value="1">Net 1 Day</option>
                  <option value="7">Net 7 Days</option>
                  <option value="14">Net 14 Days</option>
                  <option value="30">Net 30 Days</option>
                </select>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Project Description</label>
              <input type="text" defaultValue={invoice.description} />
            </div>
          </section>

          {/* --- ITEM LIST --- */}
          <section>
            <h2 className={styles.itemListTitle}>Item List</h2>
            {invoice.items.map((item, index) => (
              <div key={index} className={styles.itemRow}>
                <div className={styles.itemField}><label>Item Name</label><input type="text" defaultValue={item.name} /></div>
                <div className={styles.qtyField}><label>Qty.</label><input type="number" defaultValue={item.qty} /></div>
                <div className={styles.priceField}><label>Price</label><input type="number" defaultValue={item.price} /></div>
                <div className={styles.totalField}><label>Total</label><span>{item.total.toFixed(2)}</span></div>
                <button type="button" className={styles.deleteIcon}>🗑</button>
              </div>
            ))}
            <button type="button" className={styles.addItemBtn}>+ Add New Item</button>
          </section>
        </form>

        {/* --- EDIT FOOTER BUTTONS --- */}
        <div className={styles.editFooter}>
          <button type="button" className={styles.discardBtn} onClick={onClose}>Cancel</button>
          <button type="button" className={styles.saveBtn}>Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default EditInvoiceForm;