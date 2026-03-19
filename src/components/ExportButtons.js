import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.js';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

function ExportButtons() {
  const { transactions } = useContext(ExpenseContext);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Expense Report', 20, 20);

    transactions.forEach((t, i) => {
      doc.text(`${t.title} - ${t.amount}`, 20, 30 + i * 10);
    });

    doc.save('report.pdf');
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(transactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    XLSX.writeFile(wb, 'report.xlsx');
  };

  return (
    <div className="mb-3">
      <button className="btn btn-danger me-2" onClick={exportPDF}>PDF</button>
      <button className="btn btn-success" onClick={exportExcel}>Excel</button>
    </div>
  );
}

export default ExportButtons;