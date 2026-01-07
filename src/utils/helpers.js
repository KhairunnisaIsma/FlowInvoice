export const formatCurrency = (amount, currencyCode = 'IDR') => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
  }).format(amount);
};

export const calculateSubtotal = (items) => {
  return items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
};