import { StyleSheet } from '@react-pdf/renderer';

export const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: 'Helvetica', color: '#374151' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30, borderBottom: 2, borderColor: '#4F46E5', paddingBottom: 10 },
  brand: { fontSize: 20, fontWeight: 'bold', color: '#4F46E5' },
  invNumber: { fontSize: 12, color: '#6B7280' },
  
  infoSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  infoBox: { width: '45%' },
  infoLabel: { fontSize: 8, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 4 },
  infoText: { fontSize: 10, marginBottom: 2 },
  
  table: { marginTop: 10 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#F9FAFB', borderBottom: 1, borderColor: '#E5E7EB', padding: 8 },
  tableRow: { flexDirection: 'row', borderBottom: 0.5, borderColor: '#F3F4F6', padding: 8, alignItems: 'center' },
  
  colDesc: { width: '50%' },
  colQty: { width: '10%', textAlign: 'center' },
  colPrice: { width: '20%', textAlign: 'right' },
  colTotal: { width: '20%', textAlign: 'right' },
  
  summarySection: { marginTop: 30, flexDirection: 'row', justifyContent: 'flex-end' },
  summaryBox: { width: '40%' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 3 },
  grandTotal: { borderTop: 1, borderColor: '#E5E7EB', marginTop: 5, paddingTop: 5, fontWeight: 'bold', color: '#111827' },
  
  footer: { position: 'absolute', bottom: 40, left: 40, right: 40, borderTop: 0.5, borderColor: '#E5E7EB', paddingTop: 10 },
  notes: { fontSize: 8, color: '#6B7280' }
});