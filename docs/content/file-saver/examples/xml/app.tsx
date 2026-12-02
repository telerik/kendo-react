import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { saveAs, encodeBase64 } from '@progress/kendo-file-saver';
import './styles.css';

const orderXml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<order id="10248">\n' +
    '    <customer>Café Alfreds</customer>\n' +
    '    <product>Chai</product>\n' +
    '    <quantity>12</quantity>\n' +
    '</order>';

const App = () => {
    const saveAsBlob = () => {
        const xmlBlob = new Blob([orderXml], { type: 'application/xml' });
        saveAs(xmlBlob, 'order-10248.xml');
    };

    const saveAsDataUri = () => {
        const dataURI = 'data:application/xml;base64,' + encodeBase64(orderXml);
        saveAs(dataURI, 'order-10248.xml');
    };

    return (
        <div className="demo-container">
            <p className="info-banner">
                Export the order below as an XML file, either from a Blob or from a Base64 data URI.
            </p>
            <pre className="preview">{orderXml}</pre>
            <div className="demo-actions">
                <Button themeColor="primary" onClick={saveAsBlob}>
                    Save as Blob
                </Button>
                <Button themeColor="base" onClick={saveAsDataUri}>
                    Save as Data URI
                </Button>
            </div>
        </div>
    );
};

export default App;
