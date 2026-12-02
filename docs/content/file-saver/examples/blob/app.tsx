import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { saveAs } from '@progress/kendo-file-saver';
import './styles.css';

interface Sale {
    product: string;
    amount: number;
}

const sales: Sale[] = [
    { product: 'CloudBase Pro', amount: 4200 },
    { product: 'DataSync Enterprise', amount: 2750 },
    { product: 'SecureVault', amount: 1890 }
];

const App = () => {
    const handleSave = () => {
        const total = sales.reduce((sum, sale) => sum + sale.amount, 0);
        const lines = sales.map((sale) => `${sale.product}: $${sale.amount.toFixed(2)}`);
        const report = [
            'Daily Sales Summary',
            'Date: 2026-08-27',
            '',
            ...lines,
            '',
            `Total: $${total.toFixed(2)}`
        ].join('\n');

        const reportBlob = new Blob([report], { type: 'text/plain' });
        saveAs(reportBlob, 'daily-sales-summary.txt');
    };

    return (
        <div className="demo-container">
            <p className="info-banner">
                Generate a daily sales summary in memory and save it as a text file from a <code>Blob</code>.
            </p>
            <table className="preview">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {sales.map((sale) => (
                        <tr key={sale.product}>
                            <td>{sale.product}</td>
                            <td>${sale.amount.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Button themeColor="primary" onClick={handleSave}>
                Save Report
            </Button>
        </div>
    );
};

export default App;
