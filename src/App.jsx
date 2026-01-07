import React from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { Download, Eye } from 'lucide-react';
import { useInvoice } from './context/InvoiceContext';
import { Navbar } from './components/Layout/Navbar';
import { InvoiceForm } from './components/Form/InvoiceForm';
import { InvoicePDF } from './components/PDF/InvoicePDF';
import { calculateSubtotal } from './utils/helpers';

function App() {
  const { invoiceData } = useInvoice();

  // 1. Calculations
  const subtotal = calculateSubtotal(invoiceData.items);
  const taxAmount = subtotal * ((invoiceData.taxRate || 0) / 100);
  const discountAmount = subtotal * ((invoiceData.discountRate || 0) / 100);
  const total = subtotal + taxAmount - discountAmount;

  // 2. CONSTRUCT DYNAMIC INVOICE FILENAME
  const fullInvoiceNumber = `INV-${invoiceData.invCode || 'XXX'}-${invoiceData.invYear || '2026'}-${invoiceData.invSequence || '0001'}`;

  const pdfProps = { data: invoiceData, subtotal, total };

  return (
    <div className="min-h-screen bg-[#FFF5E6] text-[#3E2753] font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto py-12 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* LEFT COLUMN: HERO & FORM */}
        <section className="space-y-16">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter uppercase italic drop-shadow-sm">
              The Best Tool For<br /> Invoicing
            </h1>
            <div className="w-24 h-2 bg-[#FF4500]"></div>
            <p className="text-[#3E2753]/60 font-medium max-w-sm text-lg leading-relaxed">
              Professional billing solutions for modern freelancers. 
              Get your premium paperwork done in minutes.
            </p>
          </div>

          <InvoiceForm />
        </section>

        {/* RIGHT COLUMN: DOWNLOAD & PREVIEW */}
        <section className="lg:sticky lg:top-10 self-start space-y-10">
          
          <div className="flex items-center">
            {/* DOWNLOAD BUTTON: USE INVOICE ID AS FILENAME */}
            <PDFDownloadLink
              document={<InvoicePDF {...pdfProps} />}
              fileName={`${fullInvoiceNumber}.pdf`}
              className="bg-[#FF4500] text-white font-black uppercase tracking-[0.2em] px-12 py-6 text-sm transition-transform active:scale-95 shadow-xl hover:bg-[#e63e00] flex items-center gap-2"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 15% 100%, 0 80%)' }}
            >
              {({ loading }) => (
                loading ? 'Processing...' : (
                  <>
                    <Download size={18} />
                    Download PDF
                  </>
                )
              )}
            </PDFDownloadLink>
          </div>

          <div className="bg-white border-[3px] border-[#3E2753] p-1.5 aspect-[1/1.41] shadow-[20px_20px_0px_#FF450020] relative">
            <div className="absolute -top-4 -right-4 bg-[#3E2753] text-white text-[8px] font-black px-3 py-1 uppercase tracking-widest z-10">
              Live Preview
            </div>
            
            <PDFViewer width="100%" height="100%" showToolbar={false} className="border-none">
              <InvoicePDF {...pdfProps} />
            </PDFViewer>
          </div>

          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-40 px-2">
            <span>Status: Ready to Export</span>
            <span>ID: {fullInvoiceNumber}</span>
          </div>
        </section>
      </main>

      <footer className="py-20 text-[10px] font-black uppercase tracking-[0.5em] text-center text-[#3E2753] opacity-60">
        Khairunnisa Isma Hanifah &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;