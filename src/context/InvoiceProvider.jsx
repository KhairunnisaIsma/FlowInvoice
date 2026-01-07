import React from 'react';
import { useLocalStorage } from '../utils/useLocalStorage';
import { INITIAL_STATE } from '../utils/constants';
import { InvoiceContext } from './InvoiceContext';

export const InvoiceProvider = ({ children }) => {
  const [invoiceData, setInvoiceData] = useLocalStorage('invoice_data', INITIAL_STATE);

  const updateField = (field, value) => {
    setInvoiceData(prev => ({ ...prev, [field]: value }));
  };

  const addItem = () => {
    setInvoiceData(prev => ({
      ...prev,
      items: [...prev.items, { id: Math.random().toString(), description: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (id) => {
    if (invoiceData.items.length > 1) {
      setInvoiceData(prev => ({
        ...prev,
        items: prev.items.filter(item => item.id !== id)
      }));
    }
  };

  const updateItem = (id, field, value) => {
    setInvoiceData(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const resetInvoice = () => setInvoiceData(INITIAL_STATE);

  return (
    <InvoiceContext.Provider value={{ invoiceData, updateField, addItem, removeItem, updateItem, resetInvoice }}>
      {children}
    </InvoiceContext.Provider>
  );
};
