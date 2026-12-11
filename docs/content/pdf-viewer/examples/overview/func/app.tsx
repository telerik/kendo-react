import * as React from 'react';
import { PDFViewer } from '@progress/kendo-react-pdf-viewer';

const pdf = new URL(
    (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/pdfviewer/sample.pdf',
    document.baseURI
).href;

function App() {
    return <PDFViewer url={pdf} style={{ height: 615 }} />;
}

export default App;
