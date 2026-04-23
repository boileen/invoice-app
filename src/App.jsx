import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/forms/InvoiceForm';
import Sidebar from './components/layout/Sidebar';
import InvoiceDetails from './pages/InvoiceDetails';

const defaultInvoices = [
    {
      id: 'RT3080',
      paymentDue: '19 Aug 2021',
      clientName: 'Jensen Huang',
      total: 1800.90,
      status: 'Paid',
      description: 'Graphic Design',
      createdAt: '21 Aug 2021',
      clientEmail: 'alex@gmail.com',
      senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
      clientAddress: { street: '84 Church Way', city: 'Bradford', postCode: 'BD1 9PB', country: 'United Kingdom' },
      items: [
        { name: 'Banner Design', quantity: 1, price: 156.00, total: 156.00 },
        { name: 'Email Design', quantity: 2, price: 200.00, total: 400.00 }
      ],
      paymentTerms: 30
    },
    {
      id: 'XM9141',
      paymentDue: '20 Sep 2021',
      clientName: 'Alex Grim',
      total: 556.00,
      status: 'Pending',
      description: 'Web Design',
      createdAt: '15 Sep 2021',
      clientEmail: 'alexgrim@mail.com',
      senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
      clientAddress: { street: '123 Main Street', city: 'New York', postCode: '10001', country: 'United States' },
      items: [
        { name: 'Website Redesign', quantity: 1, price: 556.00, total: 556.00 }
      ],
      paymentTerms: 30
    },
    {
      id: 'RT2080',
      paymentDue: '12 Oct 2021',
      clientName: 'Alysa Werner',
      total: 102.04,
      status: 'Pending',
      description: 'Logo Redesign',
      createdAt: '10 Oct 2021',
      clientEmail: 'alysa@mail.com',
      senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
      clientAddress: { street: '123 Main St', city: 'New York', postCode: '10001', country: 'United States' },
      items: [
        { name: 'Logo Design', quantity: 1, price: 102.04, total: 102.04 }
      ],
      paymentTerms: 14
    },
    {
      id: 'AA1449',
      paymentDue: '14 Oct 2021',
      clientName: 'Mellisa Clarke',
      total: 4032.33,
      status: 'Pending',
      description: 'Brand Guidelines',
      createdAt: '11 Oct 2021',
      clientEmail: 'mellisa@mail.com',
      senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
      clientAddress: { street: '456 Oak Ave', city: 'Los Angeles', postCode: '90001', country: 'United States' },
      items: [
        { name: 'Brand Guidelines', quantity: 1, price: 4032.33, total: 4032.33 }
      ],
      paymentTerms: 7
    },
    {
      id: 'TY9141',
      paymentDue: '31 Oct 2021',
      clientName: 'Thomas Wayne',
      total: 6155.91,
      status: 'Pending',
      description: 'UI Design',
      createdAt: '21 Oct 2021',
      clientEmail: 'thomas@mail.com',
      senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
      clientAddress: { street: '789 Pine St', city: 'Chicago', postCode: '60601', country: 'United States' },
      items: [
        { name: 'UI Design', quantity: 1, price: 6155.91, total: 6155.91 }
      ],
      paymentTerms: 30
    }
  ];

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  // Helper function to safely access localStorage
  const getStorageItem = (key, fallback) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (error) {
      // Handle localStorage access errors (private browsing, full storage, etc.)
      console.warn('Unable to access localStorage:', error);
      return fallback;
    }
  };

  const setStorageItem = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Handle localStorage write errors
      console.warn('Unable to save to localStorage:', error);
    }
  };

  const [invoices, setInvoices] = useState(() => {
    return getStorageItem('invoices', defaultInvoices);
  });

  // Save invoices to localStorage whenever they change
  useEffect(() => {
    setStorageItem('invoices', invoices);
  }, [invoices]);

  const handleDeleteInvoice = (id) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  const handleMarkAsPaid = (id) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: 'Paid' } : inv
    ));
  };

  const handleEditInvoice = (invoice) => {
    // Set the invoice to edit and open the form
    setEditingInvoice(invoice);
    setIsFormOpen(true);
  };

  const handleSaveInvoice = (invoiceData) => {
    if (editingInvoice) {
      // Update existing invoice
      setInvoices(invoices.map(inv => 
        inv.id === invoiceData.id ? invoiceData : inv
      ));
      setEditingInvoice(null);
    } else {
      // Add new invoice
      setInvoices([...invoices, invoiceData]);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingInvoice(null);
  };

  return (
    <div className="app-container">
      <Sidebar />
      
      <main>
        <Routes>
          <Route 
            path="/" 
            element={<InvoiceList invoices={invoices} onOpenForm={() => { setEditingInvoice(null); setIsFormOpen(true); }} />} 
          />
          <Route 
            path="/invoice/:id" 
            element={<InvoiceDetails invoices={invoices} onDelete={handleDeleteInvoice} onMarkAsPaid={handleMarkAsPaid} onEdit={handleEditInvoice} />} 
          />
        </Routes>
      </main>

      <InvoiceForm 
        isOpen={isFormOpen} 
        onClose={handleCloseForm}
        invoiceData={editingInvoice}
        onSave={handleSaveInvoice}
      />
    </div>
  );
}

export default App;