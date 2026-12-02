import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { exportElement } from './export-element';

import './styles.css';

const App = () => {
    const element = React.useRef<HTMLDivElement>(null);
    const handleClick = () => {
        exportElement(element.current, {
            avoidLinks: true
        });
    };
    return (
        <div className="demo-container">
            <div className="manifest-card" ref={element}>
                <span className="manifest-tag">Shipment Manifest</span>
                <h2 className="manifest-title">Order #48213 — Cold Chain Freight</h2>
                <p className="manifest-body">
                    Pickup is confirmed for a temperature-controlled pallet bound for the Denver distribution center.
                    Track the shipment on the{' '}
                    <a href="https://www.fedex.com/en-us/tracking.html" target="_blank" rel="noopener noreferrer">
                        FedEx tracking portal
                    </a>{' '}
                    or review the applicable rules on the{' '}
                    <a href="https://www.cbp.gov/trade" target="_blank" rel="noopener noreferrer">
                        U.S. Customs and Border Protection site
                    </a>
                    .
                </p>
                <p className="manifest-note">
                    Archived copies drop clickable links so the printed manifest reads the same in every binder.
                </p>
            </div>
            <Button onClick={handleClick}>Export as PDF</Button>
        </div>
    );
};

export default App;
