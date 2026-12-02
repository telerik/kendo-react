import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { NumericTextBox } from '@progress/kendo-react-inputs';
import { Label } from '@progress/kendo-react-labels';
import { PageMargin } from '@progress/kendo-drawing/pdf';
import { exportElement } from './export-element';

import './styles.css';

interface SupportTier {
    severity: string;
    responseTime: string;
    resolutionTarget: string;
}

const supportTiers: SupportTier[] = [
    { severity: 'Critical', responseTime: '15 minutes', resolutionTarget: '4 hours' },
    { severity: 'High', responseTime: '1 hour', resolutionTarget: '8 hours' },
    { severity: 'Low', responseTime: '1 business day', resolutionTarget: '5 business days' }
];

const App = () => {
    const [scale, setScale] = React.useState(0.8);
    const slaRef = React.useRef<HTMLDivElement | null>(null);

    const onExport = () => {
        if (!slaRef.current) {
            return;
        }
        exportElement(slaRef.current, {
            paperSize: 'A4',
            margin: '2cm' as PageMargin,
            scale
        });
    };

    return (
        <div className="scaling-demo">
            <div className="scaling-controls">
                <Label editorId="scaleInput">Print scale</Label>
                <NumericTextBox
                    id="scaleInput"
                    value={scale}
                    onChange={(e) => setScale(e.value ?? 0.8)}
                    min={0.5}
                    max={1.5}
                    step={0.1}
                    format="N1"
                    width={120}
                />
                <Button themeColor="primary" onClick={onExport}>
                    Export SLA as PDF
                </Button>
            </div>
            <div className="sla-document" ref={slaRef}>
                <h1>IT Support Service Level Agreement</h1>
                <p className="sla-meta">Effective September 2, 2026 · Skyline Analytics Inc.</p>

                <h2>1. Service Availability</h2>
                <p>
                    Skyline Analytics guarantees a monthly uptime of 99.9% for all production services, excluding
                    scheduled maintenance announced at least 72 hours in advance.
                </p>

                <h2>2. Support Response Times</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Severity</th>
                            <th>Response Time</th>
                            <th>Resolution Target</th>
                        </tr>
                    </thead>
                    <tbody>
                        {supportTiers.map((tier) => (
                            <tr key={tier.severity}>
                                <td>{tier.severity}</td>
                                <td>{tier.responseTime}</td>
                                <td>{tier.resolutionTarget}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default App;
