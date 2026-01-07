// Kamus Bahasa untuk Label di dalam PDF
export const DICTIONARY = {
  English: {
    invoice: "INVOICE",
    billTo: "BILL TO",
    date: "DATE OF ISSUE",
    dueDate: "DUE DATE",
    description: "Product / Service Description",
    qty: "Qty",
    price: "Price",
    amount: "Amount",
    subtotal: "Subtotal",
    tax: "Tax",
    discount: "Discount",
    total: "GRAND TOTAL",
    notes: "ADDITIONAL NOTES",
    terms: "TERMS & CONDITIONS",
    method: "PAYMENT METHOD"
  },
  Indonesian: {
    invoice: "INVOICE",
    billTo: "DITAGIHKAN KEPADA",
    date: "TANGGAL TERBIT",
    dueDate: "JATUH TEMPO",
    description: "Deskripsi Produk / Jasa",
    qty: "Jumlah",
    price: "Harga",
    amount: "Total",
    subtotal: "Subtotal",
    tax: "Pajak",
    discount: "Diskon",
    total: "TOTAL AKHIR",
    notes: "CATATAN TAMBAHAN",
    terms: "SYARAT & KETENTUAN",
    method: "METODE PEMBAYARAN"
  }
};

const getCurrentTime = () => {
  const now = new Date();
  return now.getHours().toString().padStart(2, '0') + ':' + 
         now.getMinutes().toString().padStart(2, '0');
};

export const INITIAL_STATE = {
  // Segmented Invoice ID
  invCode: 'WEB',
  invYear: '2026',
  invSequence: '0001',
  
  // Date & Time
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  time: getCurrentTime(), 
  timezone: 'GMT +7',
  
  // PDF Settings
  pdfLanguage: 'English',
  paymentMethod: 'Wire Transfer',

  // Parties
  senderName: '',
  senderEmail: '',
  clientName: '',
  clientEmail: '',

  // Items
  items: [{ id: Math.random().toString(), description: '', quantity: 1, price: 0 }],
  
  // Calculation
  taxRate: 0,
  discountRate: 0,
  currency: 'USD',

  // Notes & Terms (Sesuai Permintaan)
  notes: 'Thank you for your business!',
  terms: 'Please make the payment by the due date.' 
};

export const LANGUAGES = ['English', 'Indonesian'];

export const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD - US Dollar' },
  { code: 'IDR', symbol: 'Rp', label: 'IDR - Indonesian Rupiah' },
  { code: 'EUR', symbol: '€', label: 'EUR - Euro' },
];

export const YEARS = Array.from({ length: 31 }, (_, i) => (2026 + i).toString());

export const TIMEZONES = Array.from({ length: 27 }, (_, i) => {
  const offset = i - 12;
  const prefix = offset >= 0 ? '+' : '';
  return `GMT ${prefix}${offset}`;
});