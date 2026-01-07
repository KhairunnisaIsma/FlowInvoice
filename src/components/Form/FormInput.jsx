import React from 'react';

export const FormInput = ({ placeholder, value, onChange, type = "text", error = false }) => {
  return (
    <div className="w-full">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-white border-2 px-4 py-3 text-sm font-bold outline-none transition-all ${
          error 
            ? "border-red-500 focus:border-red-600 text-red-600" 
            : "border-orange-50 focus:border-[#FF4500]"
        }`}
      />
      {error && (
        <p className="text-[9px] text-red-500 font-black mt-1 uppercase tracking-tighter">
          Please enter a valid email address
        </p>
      )}
    </div>
  );
};