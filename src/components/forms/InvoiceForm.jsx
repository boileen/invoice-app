import React, { useState, useEffect } from 'react';
import styles from './InvoiceForm.module.css';
import deleteIcon from '../../assets/icon-delete.png';

const InvoiceForm = ({ isOpen, onClose, onSave, invoiceData }) => {
  const [formData, setFormData] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (invoiceData) {
        setFormData({
          ...invoiceData,
          items: invoiceData.items || []
        });
      } else {
        const today = new Date().toISOString().split('T')[0];
        setFormData({
          id: Math.random().toString(36).substr(2, 6).toUpperCase(),
          createdAt: today,
          paymentDue: calculatePaymentDue(today, 30),
          description: '',
          paymentTerms: 30,
          clientName: '',
          clientEmail: '',
          status: 'Draft',
          senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
          clientAddress: { street: '', city: '', postCode: '', country: '' },
          items: []
        });
      }
      setErrors({});
    }
  }, [invoiceData, isOpen]);

  const calculatePaymentDue = (invoiceDate, terms) => {
    const date = new Date(invoiceDate);
    date.setDate(date.getDate() + terms);
    return date.toISOString().split('T')[0];
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.clientName.trim()) newErrors.clientName = 'Client name is required';
    if (!formData.clientEmail.trim()) newErrors.clientEmail = 'Client email is required';
    if (!formData.clientAddress.street.trim()) newErrors.clientStreet = 'Client street address is required';
    if (!formData.clientAddress.city.trim()) newErrors.clientCity = 'Client city is required';
    if (!formData.clientAddress.postCode.trim()) newErrors.clientPostCode = 'Client post code is required';
    if (!formData.clientAddress.country.trim()) newErrors.clientCountry = 'Client country is required';
    if (!formData.description.trim()) newErrors.description = 'Project description is required';
    if (formData.items.length === 0) newErrors.items = 'At least one item is required';
    
    // Validate items
    formData.items.forEach((item, index) => {
      if (!item.name.trim()) newErrors[`item_${index}_name`] = 'Item name is required';
      if (item.quantity <= 0) newErrors[`item_${index}_qty`] = 'Quantity must be greater than 0';
      if (item.price <= 0) newErrors[`item_${index}_price`] = 'Price must be greater than 0';
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (!isOpen || !formData) return null;

  const handleInputChange = (e, path) => {
    const { value } = e.target;
    const keys = path.split('.');
    const newFormData = JSON.parse(JSON.stringify(formData));
    
    let obj = newFormData;
    for (let i = 0; i < keys.length - 1; i++) {
      obj = obj[keys[i]];
    }
    obj[keys[keys.length - 1]] = value;
    
    setFormData(newFormData);
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    const newFormData = JSON.parse(JSON.stringify(formData));
    newFormData.createdAt = newDate;
    newFormData.paymentDue = calculatePaymentDue(newDate, formData.paymentTerms);
    setFormData(newFormData);
  };

  const handlePaymentTermsChange = (e) => {
    const newTerms = parseInt(e.target.value);
    const newFormData = JSON.parse(JSON.stringify(formData));
    newFormData.paymentTerms = newTerms;
    newFormData.paymentDue = calculatePaymentDue(formData.createdAt, newTerms);
    setFormData(newFormData);
  };

  const handleItemChange = (index, field, value) => {
    const newFormData = JSON.parse(JSON.stringify(formData));
    newFormData.items[index][field] = field === 'quantity' || field === 'price' ? parseFloat(value) || 0 : value;
    
    if (field === 'quantity' || field === 'price') {
      newFormData.items[index].total = newFormData.items[index].quantity * newFormData.items[index].price;
    }
    
    setFormData(newFormData);
  };

  const handleAddItem = () => {
    const newFormData = JSON.parse(JSON.stringify(formData));
    newFormData.items.push({
      name: '',
      quantity: 1,
      price: 0,
      total: 0
    });
    setFormData(newFormData);
  };

  const handleDeleteItem = (index) => {
    const newFormData = JSON.parse(JSON.stringify(formData));
    newFormData.items.splice(index, 1);
    setFormData(newFormData);
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => sum + (item.total || 0), 0);
  };

  const handleSubmit = (status = null) => {
    if (!validateForm()) return;
    
    const updatedData = {
      ...formData,
      paymentDue: formatDate(formData.paymentDue),
      createdAt: formatDate(formData.createdAt),
      total: calculateTotal(),
      status: status || formData.status
    };
    onSave(updatedData);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.contentWrapper}>
          <h1 className={styles.title}>
            {invoiceData ? (
              <>Edit <span className={styles.hash}>#</span>{invoiceData.id}</>
            ) : (
              'New Invoice'
            )}
          </h1>

          <div className={styles.scrollArea}>
            <section className={styles.section}>
              <p className={styles.sectionLabel}>Bill From</p>
              <div className={styles.field}>
                <label>Street Address</label>
                <input 
                  type="text" 
                  value={formData.senderAddress.street}
                  onChange={(e) => handleInputChange(e, 'senderAddress.street')}
                />
              </div>
              <div className={styles.grid3}>
                <div className={styles.field}>
                  <label>City</label>
                  <input 
                    type="text" 
                    value={formData.senderAddress.city}
                    onChange={(e) => handleInputChange(e, 'senderAddress.city')}
                  />
                </div>
                <div className={styles.field}>
                  <label>Post Code</label>
                  <input 
                    type="text" 
                    value={formData.senderAddress.postCode}
                    onChange={(e) => handleInputChange(e, 'senderAddress.postCode')}
                  />
                </div>
                <div className={styles.field}>
                  <label>Country</label>
                  <input 
                    type="text" 
                    value={formData.senderAddress.country}
                    onChange={(e) => handleInputChange(e, 'senderAddress.country')}
                  />
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <p className={styles.sectionLabel}>Bill To</p>
              <div className={styles.field}>
                <label>Client's Name</label>
                <input 
                  type="text" 
                  value={formData.clientName}
                  onChange={(e) => handleInputChange(e, 'clientName')}
                  className={errors.clientName ? styles.errorInput : ''}
                  placeholder="Required"
                />
                {errors.clientName && <span className={styles.errorText}>{errors.clientName}</span>}
              </div>
              <div className={styles.field}>
                <label>Client's Email</label>
                <input 
                  type="email" 
                  value={formData.clientEmail}
                  onChange={(e) => handleInputChange(e, 'clientEmail')}
                  className={errors.clientEmail ? styles.errorInput : ''}
                  placeholder="e.g. email@example.com"
                />
                {errors.clientEmail && <span className={styles.errorText}>{errors.clientEmail}</span>}
              </div>
              <div className={styles.field}>
                <label>Street Address</label>
                <input 
                  type="text" 
                  value={formData.clientAddress.street}
                  onChange={(e) => handleInputChange(e, 'clientAddress.street')}
                  className={errors.clientStreet ? styles.errorInput : ''}
                />
                {errors.clientStreet && <span className={styles.errorText}>{errors.clientStreet}</span>}
              </div>
              <div className={styles.grid3}>
                <div className={styles.field}>
                  <label>City</label>
                  <input 
                    type="text" 
                    value={formData.clientAddress.city}
                    onChange={(e) => handleInputChange(e, 'clientAddress.city')}
                    className={errors.clientCity ? styles.errorInput : ''}
                  />
                  {errors.clientCity && <span className={styles.errorText}>{errors.clientCity}</span>}
                </div>
                <div className={styles.field}>
                  <label>Post Code</label>
                  <input 
                    type="text" 
                    value={formData.clientAddress.postCode}
                    onChange={(e) => handleInputChange(e, 'clientAddress.postCode')}
                    className={errors.clientPostCode ? styles.errorInput : ''}
                  />
                  {errors.clientPostCode && <span className={styles.errorText}>{errors.clientPostCode}</span>}
                </div>
                <div className={styles.field}>
                  <label>Country</label>
                  <input 
                    type="text" 
                    value={formData.clientAddress.country}
                    onChange={(e) => handleInputChange(e, 'clientAddress.country')}
                    className={errors.clientCountry ? styles.errorInput : ''}
                  />
                  {errors.clientCountry && <span className={styles.errorText}>{errors.clientCountry}</span>}
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <p className={styles.sectionLabel}>Invoice Details</p>
              <div className={styles.grid2}>
                <div className={styles.field}>
                  <label>Invoice Date</label>
                  <input 
                    type="date" 
                    value={formData.createdAt}
                    onChange={handleDateChange}
                  />
                </div>
                <div className={styles.field}>
                  <label>Payment Terms</label>
                  <select 
                    value={formData.paymentTerms}
                    onChange={handlePaymentTermsChange}
                  >
                    <option value={1}>Net 1 Day</option>
                    <option value={7}>Net 7 Days</option>
                    <option value={14}>Net 14 Days</option>
                    <option value={30}>Net 30 Days</option>
                  </select>
                </div>
              </div>
              <div className={styles.field}>
                <label>Payment Due Date</label>
                <div className={styles.paymentDueDisplay}>
                  {formatDate(formData.paymentDue)}
                </div>
              </div>
              <div className={styles.field}>
                <label>Project Description</label>
                <input 
                  type="text" 
                  value={formData.description}
                  onChange={(e) => handleInputChange(e, 'description')}
                  className={errors.description ? styles.errorInput : ''}
                />
                {errors.description && <span className={styles.errorText}>{errors.description}</span>}
              </div>
            </section>

            <div className={styles.itemList}>
              <h3 className={styles.itemTitle}>Item List</h3>
              <div className={styles.itemGridHeader}>
                <span>Item Name</span>
                <span>Qty.</span>
                <span>Price</span>
                <span>Total</span>
                <span></span>
              </div>
              
              {formData.items.map((item, index) => (
                <div key={index} className={styles.itemRow}>
                  <div className={styles.field}>
                    <input 
                      type="text" 
                      value={item.name}
                      onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                      placeholder="Item name"
                      className={errors[`item_${index}_name`] ? styles.errorInput : ''}
                    />
                    {errors[`item_${index}_name`] && <span className={styles.errorText}>{errors[`item_${index}_name`]}</span>}
                  </div>
                  <div className={styles.field}>
                    <input 
                      type="number" 
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                      placeholder="0"
                      className={errors[`item_${index}_qty`] ? styles.errorInput : ''}
                    />
                    {errors[`item_${index}_qty`] && <span className={styles.errorText}>{errors[`item_${index}_qty`]}</span>}
                  </div>
                  <div className={styles.field}>
                    <input 
                      type="number" 
                      value={item.price}
                      onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                      placeholder="0.00"
                      className={errors[`item_${index}_price`] ? styles.errorInput : ''}
                    />
                    {errors[`item_${index}_price`] && <span className={styles.errorText}>{errors[`item_${index}_price`]}</span>}
                  </div>
                  <div className={styles.totalVal}>£ {item.total.toFixed(2)}</div>
                  <button 
                    className={styles.deleteBtn} 
                    type="button"
                    onClick={() => handleDeleteItem(index)}
                  >
                    <img src={deleteIcon} alt="Delete" className={styles.deleteImg} />
                  </button>
                </div>
              ))}

              <button 
                className={styles.addNewBtn} 
                type="button"
                onClick={handleAddItem}
              >
                + Add New Item
              </button>
              {errors.items && <span className={styles.errorText}>{errors.items}</span>}
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          {invoiceData ? (
            <>
              <button className={styles.cancelBtn} type="button" onClick={onClose}>Cancel</button>
              <button className={styles.saveChangesBtn} type="button" onClick={() => handleSubmit('Pending')}>Save Changes</button>
            </>
          ) : (
            <>
              <button className={styles.discardBtn} type="button" onClick={onClose}>Discard</button>
              <div className={styles.footerRight}>
                <button className={styles.draftBtn} type="button" onClick={() => handleSubmit('Draft')}>Save as Draft</button>
                <button className={styles.sendBtn} type="button" onClick={() => handleSubmit('Pending')}>Save & Send</button>
              </div>
            </>
          )}
        </footer>
      </div>
    </div>
  );
};

export default InvoiceForm;