import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { drawDOM, exportPDF } from '@progress/kendo-drawing';

const App = () => {
    const reportRef = React.useRef<HTMLDivElement>(null);
    const [base64Value, setBase64Value] = React.useState('');

    const createBase64Value = async () => {
        if (!reportRef.current) {
            return;
        }

        const group = await drawDOM(reportRef.current, { paperSize: 'A4' });
        const dataUri = await exportPDF(group);
        setBase64Value(dataUri.split(';base64,')[1] ?? '');
    };

    return (
        <div>
            <Button type="button" themeColor="primary" onClick={createBase64Value}>
                Create Base64 string
            </Button>
            <div ref={reportRef}>
                <h3>Shipment summary</h3>
                <p>24 shipments are scheduled for dispatch.</p>
            </div>
            {base64Value && <p>Base64 prefix: {base64Value.slice(0, 80)}...</p>}
        </div>
    );
};

export default App;
