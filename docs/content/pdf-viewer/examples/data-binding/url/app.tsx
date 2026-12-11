import * as React from 'react';
import { PDFViewer } from '@progress/kendo-react-pdf-viewer';

const App = () => (
    <PDFViewer
        url="https://demos.telerik.com/kendo-angular-ui/assets/pdfviewer/sample.pdf"
        style={{ height: 550 }}
    />
);

export default App;
