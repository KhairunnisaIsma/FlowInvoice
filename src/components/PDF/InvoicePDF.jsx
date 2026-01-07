import React from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
import { styles } from './PDFStyles';
import { formatCurrency } from '../../utils/helpers';
import { DICTIONARY } from '../../utils/constants';

export const InvoicePDF = ({ data, subtotal, total }) => {
  // 1. Pilih label berdasarkan bahasa yang dipilih user
  const labels = DICTIONARY[data.pdfLanguage] || DICTIONARY.English;

  // 2. Format Data
  const fullInvoiceNumber = `INV-${data.invCode || 'XXX'}-${data.invYear || '2026'}-${data.invSequence || '0000'}`;
  const formattedDate = `${data.date || ''} ${data.time || ''} ${data.timezone || ''}`;
  const formattedDueDate = `${data.dueDate || ''} ${data.time || ''} ${data.timezone || ''}`;

  const taxAmount = subtotal * ((data.taxRate || 0) / 100);
  const discountAmount = subtotal * ((data.discountRate || 0) / 100);

  return (
    <Document title={fullInvoiceNumber}>
      <Page size="A4" style={styles.page}>
        
        {/* HEADER SECTION */}
        <View style={[styles.header, { borderBottomColor: '#FF4500', borderBottomWidth: 3 }]}>
          <View>
            <Text style={[styles.brand, { color: '#FF4500', fontSize: 24 }]}>{labels.invoice}</Text>
            <Text style={[styles.invNumber, { marginTop: 4 }]}>{fullInvoiceNumber}</Text>
          </View>
          <View style={{ textAlign: 'right' }}>
            <Text style={{ fontWeight: 'bold', fontSize: 11, color: '#3E2753' }}>
              {data.senderName || 'SENDER NAME'}
            </Text>
            <Text style={{ fontSize: 9, color: '#6B7280', marginTop: 2 }}>
              {data.senderEmail || 'sender@email.com'}
            </Text>
          </View>
        </View>

        {/* INFO SECTION: CLIENT & DATES */}
        <View style={styles.infoSection}>
          {/* Bill To & Payment Method */}
          <View style={styles.infoBox}>
            <Text style={[styles.infoLabel, { color: '#FF4500' }]}>{labels.billTo}:</Text>
            <Text style={{ fontWeight: 'bold', fontSize: 10, marginBottom: 2, color: '#3E2753' }}>
              {data.clientName || 'CLIENT NAME'}
            </Text>
            <Text style={{ fontSize: 9, color: '#4B5563', marginBottom: 10 }}>
              {data.clientEmail || 'client@email.com'}
            </Text>
            
            <Text style={[styles.infoLabel, { color: '#FF4500' }]}>{labels.method}:</Text>
            <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#3E2753' }}>
              {data.paymentMethod || 'Wire Transfer'}
            </Text>
          </View>

          {/* Dates & Time */}
          <View style={[styles.infoBox, { textAlign: 'right' }]}>
            <Text style={styles.infoLabel}>{labels.date}:</Text>
            <Text style={styles.infoText}>{formattedDate}</Text>
            
            <Text style={[styles.infoLabel, { marginTop: 10 }]}>{labels.dueDate}:</Text>
            <Text style={styles.infoText}>{formattedDueDate}</Text>
          </View>
        </View>

        {/* TABLE SECTION */}
        <View style={styles.table}>
          <View style={[styles.tableHeader, { backgroundColor: '#3E2753' }]}>
            <Text style={[styles.colDesc, { color: '#FFFFFF' }]}>{labels.description}</Text>
            <Text style={[styles.colQty, { color: '#FFFFFF' }]}>{labels.qty}</Text>
            <Text style={[styles.colPrice, { color: '#FFFFFF' }]}>{labels.price}</Text>
            <Text style={[styles.colTotal, { color: '#FFFFFF' }]}>{labels.amount}</Text>
          </View>

          {data.items.map((item, i) => (
            <View key={i} style={styles.tableRow}>
              <Text style={styles.colDesc}>{item.description || 'No Description'}</Text>
              <Text style={styles.colQty}>{item.quantity}</Text>
              <Text style={styles.colPrice}>{formatCurrency(item.price, data.currency)}</Text>
              <Text style={styles.colTotal}>{formatCurrency(item.price * item.quantity, data.currency)}</Text>
            </View>
          ))}
        </View>

        {/* SUMMARY SECTION */}
        <View style={styles.summarySection}>
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={{ color: '#6B7280' }}>{labels.subtotal}</Text>
              <Text style={{ fontWeight: 'bold' }}>{formatCurrency(subtotal, data.currency)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={{ color: '#6B7280' }}>{labels.tax} ({data.taxRate}%)</Text>
              <Text style={{ fontWeight: 'bold' }}>{formatCurrency(taxAmount, data.currency)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={{ color: '#6B7280' }}>{labels.discount} ({data.discountRate}%)</Text>
              <Text style={{ fontWeight: 'bold' }}>-{formatCurrency(discountAmount, data.currency)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.grandTotal, { borderTopColor: '#FF4500' }]}>
              <Text style={{ fontSize: 12, color: '#FF4500', fontWeight: 'bold' }}>{labels.total}</Text>
              <Text style={{ fontSize: 12, color: '#FF4500', fontWeight: 'bold' }}>{formatCurrency(total, data.currency)}</Text>
            </View>
          </View>
        </View>

        {/* FOOTER SECTION: NOTES & TERMS */}
        <View style={[styles.footer, { borderTopColor: '#E5E7EB' }]}>
          <View style={{ marginBottom: 12 }}>
            <Text style={[styles.infoLabel, { color: '#3E2753' }]}>{labels.notes}:</Text>
            <Text style={[styles.notes, { lineHeight: 1.4 }]}>
              {data.notes || 'Thank you for your business!'}
            </Text>
          </View>
          
          <View>
            <Text style={[styles.infoLabel, { color: '#3E2753' }]}>{labels.terms}:</Text>
            <Text style={[styles.notes, { lineHeight: 1.4 }]}>
              {data.terms || 'Please make the payment by the due date.'}
            </Text>
          </View>
        </View>

      </Page>
    </Document>
  );
};