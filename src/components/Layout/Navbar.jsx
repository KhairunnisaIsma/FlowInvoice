import React from 'react';
import { useInvoice } from '../../context/InvoiceContext';
import { RotateCcw } from 'lucide-react';

export const Navbar = () => {
  const { resetInvoice } = useInvoice();

  return (
    <nav className="px-6 md:px-12 py-8 flex justify-between items-center bg-transparent">
      <div className="flex items-center gap-10">
        {/* Logo Section - Hapus 'uppercase' dan ganti teks */}
        <div className="flex items-center gap-2 font-black text-2xl tracking-tighter text-[#3E2753]">
          <div className="w-6 h-6 bg-[#3E2753] rotate-45 shadow-[4px_4px_0px_#FF4500]"></div>
          FlowInvoice
        </div>
        
        {/* Navigation Link */}
        <div className="hidden md:flex text-[10px] font-black uppercase tracking-[0.3em] text-[#3E2753]">
          <span className="border-b-2 border-[#FF4500] pb-1">Editor</span>
        </div>
      </div>
      
      {/* Reset Action */}
      <button 
        onClick={() => confirm('This will clear all data. Continue?') && resetInvoice()}
        className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#3E2753] hover:text-[#FF4500] transition-all border-b-2 border-[#3E2753] hover:border-[#FF4500] pb-0.5"
      >
        <RotateCcw size={14} strokeWidth={3} />
        RESET DRAFT
      </button>
    </nav>
  );
};