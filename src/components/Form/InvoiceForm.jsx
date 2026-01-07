import React from 'react';
import { useInvoice } from '../../context/InvoiceContext';
import { FormInput } from './FormInput';
import { ItemList } from './ItemList';
import { CURRENCIES, YEARS, TIMEZONES, LANGUAGES } from '../../utils/constants';

export const InvoiceForm = () => {
  const { invoiceData, updateField } = useInvoice();

  // Helper: Validasi Email
  const isValidEmail = (email) => {
    return email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  return (
    <div className="bg-white p-8 md:p-12 border-l-8 border-[#FF4500] space-y-10">
      
      {/* 1. PDF SETTINGS & PAYMENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-[#FF4500] block">Invoice PDF Language</label>
          <select 
            className="w-full bg-white border-2 border-orange-50 px-4 py-3 text-sm font-bold focus:border-[#FF4500] outline-none cursor-pointer"
            value={invoiceData.pdfLanguage}
            onChange={(e) => updateField('pdfLanguage', e.target.value)}
          >
            {LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-[#FF4500] block">Payment Method</label>
          <input 
            className="w-full bg-white border-2 border-orange-50 px-4 py-3 text-sm font-bold focus:border-[#FF4500] outline-none"
            placeholder="e.g. Wire Transfer, PayPal"
            value={invoiceData.paymentMethod}
            onChange={(e) => updateField('paymentMethod', e.target.value)}
          />
        </div>
      </div>

      {/* 2. INVOICE IDENTIFIER (SIMETRIS) */}
      <div className="space-y-3">
        <h2 className="text-[10px] font-black text-[#FF4500] uppercase tracking-[0.3em]">Invoice Identifier</h2>
        <div className="flex h-12 border-2 border-orange-50 rounded-lg overflow-hidden focus-within:border-[#FF4500] transition-all">
          <div className="flex-[1_1_0px] bg-[#3E2753] text-white flex items-center justify-center text-[10px] font-black">INV</div>
          <div className="w-6 flex-shrink-0 flex items-center justify-center text-gray-300 font-bold border-r-2 border-orange-50 bg-white">-</div>
          <input className="flex-[1_1_0px] min-w-0 text-center font-bold text-sm border-r-2 border-orange-50 outline-none" value={invoiceData.invCode} onChange={(e) => updateField('invCode', e.target.value.toUpperCase().slice(0,3))} />
          <div className="w-6 flex-shrink-0 flex items-center justify-center text-gray-300 font-bold border-r-2 border-orange-50 bg-white">-</div>
          <select className="flex-[1_1_0px] min-w-0 text-center font-bold text-sm border-r-2 border-orange-50 outline-none bg-white cursor-pointer appearance-none" style={{ textAlignLast: 'center' }} value={invoiceData.invYear} onChange={(e) => updateField('invYear', e.target.value)}>
            {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
          <div className="w-6 flex-shrink-0 flex items-center justify-center text-gray-300 font-bold border-r-2 border-orange-50 bg-white">-</div>
          <input className="flex-[1_1_0px] min-w-0 text-center font-bold text-sm outline-none" value={invoiceData.invSequence} onChange={(e) => updateField('invSequence', e.target.value.slice(0,4))} placeholder="0001" />
        </div>
      </div>

      {/* 3. CONFIGURATION (ORANGE LABELS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#FF4500]">Currency</label>
          <select className="w-full border-2 border-orange-50 p-3 text-sm font-bold outline-none focus:border-[#FF4500] bg-white" value={invoiceData.currency} onChange={(e) => updateField('currency', e.target.value)}>
            {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#FF4500]">Invoice Time</label>
          <input type="time" className="w-full border-2 border-orange-50 p-3 text-sm font-bold outline-none" value={invoiceData.time} onChange={(e) => updateField('time', e.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#FF4500]">Timezone</label>
          <select className="w-full border-2 border-orange-50 p-3 text-sm font-bold outline-none focus:border-[#FF4500] bg-white font-medium" value={invoiceData.timezone} onChange={(e) => updateField('timezone', e.target.value)}>
            {TIMEZONES.map(tz => <option key={tz} value={tz}>{tz}</option>)}
          </select>
        </div>
      </div>

      {/* 4. SENDER & CLIENT (WITH EMAIL VALIDATION) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h3 className="font-black uppercase text-sm border-b-2 border-gray-100 pb-2 text-[#3E2753]">Sender Info</h3>
          <FormInput placeholder="Name / Company" value={invoiceData.senderName} onChange={(e) => updateField('senderName', e.target.value)} />
          <FormInput 
            type="email" 
            placeholder="Email Address" 
            value={invoiceData.senderEmail} 
            onChange={(e) => updateField('senderEmail', e.target.value)}
            error={!isValidEmail(invoiceData.senderEmail)}
          />
        </div>
        <div className="space-y-4">
          <h3 className="font-black uppercase text-sm border-b-2 border-gray-100 pb-2 text-[#3E2753]">Bill To (Client)</h3>
          <FormInput placeholder="Recipient Name" value={invoiceData.clientName} onChange={(e) => updateField('clientName', e.target.value)} />
          <FormInput 
            type="email" 
            placeholder="Client Email" 
            value={invoiceData.clientEmail} 
            onChange={(e) => updateField('clientEmail', e.target.value)}
            error={!isValidEmail(invoiceData.clientEmail)}
          />
        </div>
      </div>

      <ItemList />

      {/* 5. NOTES & TERMS (ORANGE LABELS) */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 pt-8 border-t-2 border-gray-100">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#FF4500] block">Additional Notes</label>
            <textarea className="w-full border-2 border-orange-50 p-4 text-sm min-h-[100px] resize-none outline-none focus:border-[#FF4500]" placeholder="Thank you..." value={invoiceData.notes} onChange={(e) => updateField('notes', e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#FF4500] block">Terms & Conditions</label>
            <textarea className="w-full border-2 border-orange-50 p-4 text-sm min-h-[100px] resize-none outline-none focus:border-[#FF4500] font-medium" value={invoiceData.terms} onChange={(e) => updateField('terms', e.target.value)} />
          </div>
        </div>
        <div className="bg-[#FFF5E6] p-8 space-y-4 flex flex-col justify-center h-fit border-2 border-orange-100">
          <div className="flex justify-between font-bold text-xs uppercase text-[#3E2753]">
            <span>Tax (%)</span>
            <input type="number" className="bg-transparent border-b-2 border-[#3E2753] w-12 text-right outline-none" value={invoiceData.taxRate} onChange={(e) => updateField('taxRate', Number(e.target.value))} />
          </div>
          <div className="flex justify-between font-bold text-xs uppercase text-[#3E2753]">
            <span>Discount (%)</span>
            <input type="number" className="bg-transparent border-b-2 border-[#3E2753] w-12 text-right outline-none" value={invoiceData.discountRate} onChange={(e) => updateField('discountRate', Number(e.target.value))} />
          </div>
        </div>
      </div>
    </div>
  );
};