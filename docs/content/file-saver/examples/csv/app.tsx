import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { saveAs, encodeBase64 } from '@progress/kendo-file-saver';
import './styles.css';

interface Customer {
    name: string;
    city: string;
    email: string;
}

const customers: Customer[] = [
    { name: 'Johanna Müller', city: 'Düsseldorf', email: 'johanna.muller@example.com' },
    { name: 'François Dupont', city: 'Genève', email: 'francois.dupont@example.com' },
    { name: 'Åsa Björk', city: 'Umeå', email: 'asa.bjork@example.com' }
];

const App = () => {
    const handleSave = () => {
        const rows = customers.map((customer) => `${customer.name},${customer.city},${customer.email}`).join('\n');
        const csv = `Name,City,Email\n${rows}\n`;
        // Prefix a UTF-8 BOM so Excel recognizes the encoding instead of misreading accented characters
        const dataURI = 'data:text/csv;base64,' + encodeBase64('\uFEFF' + csv);
        saveAs(dataURI, 'customers.csv');
    };

    return (
        <div className="demo-container">
            <p className="info-banner">
                The customer list below contains accented characters that require Base64 encoding before they can be
                saved as a CSV file.
            </p>
            <table className="preview">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>City</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.name}>
                            <td>{customer.name}</td>
                            <td>{customer.city}</td>
                            <td>{customer.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Button themeColor="primary" onClick={handleSave}>
                Save as CSV
            </Button>
        </div>
    );
};

export default App;
