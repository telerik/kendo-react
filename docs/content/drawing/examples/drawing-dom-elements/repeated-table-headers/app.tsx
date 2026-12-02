import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { exportElement } from './export-element';
import { invoiceData } from './invoice-data';

import './styles.css';

const data = [...invoiceData, ...invoiceData, ...invoiceData];

const App = () => {
    const element = React.useRef<HTMLDivElement | null>(null);

    const handleClick = () => {
        exportElement(element.current as HTMLDivElement, {
            paperSize: 'A4',
            repeatHeaders: true
        });
    };

    return (
        <div>
            <Button onClick={handleClick}>Export PDF...</Button>
            <div ref={element}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Unit Price</th>
                            <th>Qty</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={index}>
                                <td>{row.productName}</td>
                                <td>{row.unitPrice}</td>
                                <td>{row.qty}</td>
                                <td>{row.total}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default App;
