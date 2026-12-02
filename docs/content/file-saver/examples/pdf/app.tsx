import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { saveAs } from '@progress/kendo-file-saver';
import './styles.css';

interface InvoiceItem {
    description: string;
    amount: number;
}

interface Invoice {
    id: string;
    customer: string;
    date: string;
    items: InvoiceItem[];
}

const invoice: Invoice = {
    id: '10248',
    customer: 'Café Alfreds',
    date: '2026-08-27',
    items: [
        { description: 'Web design services', amount: 180 },
        { description: 'Monthly hosting', amount: 68 }
    ]
};

const total = invoice.items.reduce((sum, item) => sum + item.amount, 0);

// Builds a styled, self-contained one-page PDF from the invoice data; no PDF generation library is required
const buildPdfContent = () => {
    const pageWidth = 340;
    const marginX = 24;
    const amountX = 250;
    const rowHeight = 18;
    const headerHeight = 42;
    const pageHeight = headerHeight + 78 + invoice.items.length * rowHeight;

    let y = pageHeight - headerHeight - 24;
    const lines: string[] = [];

    lines.push('q', '0.235 0.478 0.804 rg', `0 ${pageHeight - headerHeight} ${pageWidth} ${headerHeight} re f`, 'Q');
    lines.push('1 1 1 rg', 'BT', '/F1 14 Tf');
    lines.push(`1 0 0 1 ${marginX} ${pageHeight - 27} Tm`, '(INVOICE) Tj');
    lines.push(`1 0 0 1 ${amountX} ${pageHeight - 27} Tm`, `(#${invoice.id}) Tj`, 'ET');

    lines.push('0 0 0 rg', 'BT', '/F1 11 Tf');
    lines.push(`1 0 0 1 ${marginX} ${y} Tm`, `(${invoice.customer}) Tj`);
    y -= rowHeight;
    lines.push(`1 0 0 1 ${marginX} ${y} Tm`, `(Date: ${invoice.date}) Tj`, 'ET');
    y -= 12;

    lines.push('0.7 0.7 0.7 RG', '1 w', `${marginX} ${y} m ${pageWidth - marginX} ${y} l S`);
    y -= rowHeight;

    lines.push('BT', '/F1 10 Tf');
    invoice.items.forEach((item) => {
        lines.push(`1 0 0 1 ${marginX} ${y} Tm`, `(${item.description}) Tj`);
        lines.push(`1 0 0 1 ${amountX} ${y} Tm`, `($${item.amount.toFixed(2)}) Tj`);
        y -= rowHeight;
    });
    lines.push('ET');

    lines.push('0.7 0.7 0.7 RG', `${marginX} ${y} m ${pageWidth - marginX} ${y} l S`);
    y -= rowHeight + 4;

    lines.push('0.235 0.478 0.804 rg', 'BT', '/F1 13 Tf');
    lines.push(`1 0 0 1 ${marginX} ${y} Tm`, '(Total due) Tj');
    lines.push(`1 0 0 1 ${amountX} ${y} Tm`, `($${total.toFixed(2)}) Tj`, 'ET');
    y -= rowHeight + 10;

    lines.push('0.5 0.5 0.5 rg', 'BT', '/F1 9 Tf');
    lines.push(`1 0 0 1 ${marginX} ${y} Tm`, '(Thank you for your business!) Tj', 'ET');

    const contentStream = lines.join('\n');

    return `%PDF-1.1
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >> endobj
5 0 obj << /Length ${contentStream.length} >>
stream
${contentStream}
endstream
endobj
trailer << /Root 1 0 R /Size 5 >>
%%EOF`;
};

const App = () => {
    const handleSave = () => {
        const pdfContent = buildPdfContent();
        // Every character maps to a single byte matching /WinAnsiEncoding, so accented letters like "é" render correctly;
        // encoding as UTF-8 instead would split them into two bytes and corrupt the text
        const base64 = btoa(pdfContent);
        const dataURI = 'data:application/pdf;base64,' + base64;
        saveAs(dataURI, `invoice-${invoice.id}.pdf`);
    };

    return (
        <div className="demo-container">
            <p className="info-banner">
                Generate a PDF invoice for the order below and save its binary contents as a Base64 data URI.
            </p>
            <div className="invoice-preview">
                <div className="invoice-header">
                    <span>Invoice #{invoice.id}</span>
                    <span>{invoice.date}</span>
                </div>
                <p className="invoice-customer">{invoice.customer}</p>
                <table className="invoice-items">
                    <tbody>
                        {invoice.items.map((item) => (
                            <tr key={item.description}>
                                <td>{item.description}</td>
                                <td>${item.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="invoice-total">
                    <span>Total due</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>
            <Button themeColor="primary" onClick={handleSave}>
                Save as PDF
            </Button>
        </div>
    );
};

export default App;
