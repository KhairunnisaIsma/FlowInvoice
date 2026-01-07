import React from 'react';
import { Trash2, Plus } from 'lucide-react';
import { useInvoice } from '../../context/InvoiceContext';

export const ItemList = () => {
  const { invoiceData, updateItem, addItem, removeItem } = useInvoice();

  return (
    <div className="mt-8">
      <h3 className="text-sm font-bold text-gray-700 mb-4 border-b pb-2">PRODUCTS / SERVICES</h3>
      <div className="space-y-3">
        {invoiceData.items.map((item) => (
          <div key={item.id} className="grid grid-cols-12 gap-3 items-start animate-in fade-in slide-in-from-left-2">
            <div className="col-span-6">
              <input
                placeholder="Product/Service description"
                className="w-full border rounded-lg p-2 text-sm"
                value={item.description}
                onChange={(e) => updateItem(item.id, 'description', e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <input
                type="number"
                placeholder="Qty"
                className="w-full border rounded-lg p-2 text-sm text-center"
                value={item.quantity}
                onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
              />
            </div>
            <div className="col-span-3">
              <input
                type="number"
                placeholder="Price"
                className="w-full border rounded-lg p-2 text-sm"
                value={item.price}
                onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))}
              />
            </div>
            <div className="col-span-1 py-2">
              <button 
                onClick={() => removeItem(item.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <button 
        onClick={addItem}
        className="mt-4 flex items-center gap-2 text-primary text-sm font-bold hover:underline"
      >
        <Plus size={16} /> Add Row
      </button>
    </div>
  );
};