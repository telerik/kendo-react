import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { exportInvoice } from './export-invoice';
import { invoice, subtotal, taxAmount, totalDue } from './invoice-data';

import './styles.css';

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const App = () => {
    const subtotalAmount = subtotal(invoice.items);
    const taxAmountValue = taxAmount(invoice.items, invoice.taxRate);
    const totalDueAmount = totalDue(invoice.items, invoice.taxRate);

    const onExport = () => {
        exportInvoice(invoice);
    };

    return (
        <div className="invoice-demo">
            <div className="invoice-card">
                <header className="invoice-card-header">
                    <h2 className="invoice-company">{invoice.company.name}</h2>
                    <p className="invoice-meta">
                        Invoice {invoice.number} · Due {invoice.dueDate}
                    </p>
                </header>
                <dl className="invoice-summary">
                    <div className="invoice-summary-row">
                        <dt>Billed to</dt>
                        <dd>{invoice.client.name}</dd>
                    </div>
                    <div className="invoice-summary-row">
                        <dt>Line items</dt>
                        <dd>{invoice.items.length}</dd>
                    </div>
                    <div className="invoice-summary-row">
                        <dt>Subtotal</dt>
                        <dd>{currencyFormatter.format(subtotalAmount)}</dd>
                    </div>
                    <div className="invoice-summary-row">
                        <dt>Tax ({invoice.taxRate * 100}%)</dt>
                        <dd>{currencyFormatter.format(taxAmountValue)}</dd>
                    </div>
                    <div className="invoice-summary-row invoice-summary-total">
                        <dt>Amount due</dt>
                        <dd>{currencyFormatter.format(totalDueAmount)}</dd>
                    </div>
                </dl>
                <Button themeColor="primary" onClick={onExport}>
                    Download invoice PDF
                </Button>
            </div>
        </div>
    );
};

export default App;
