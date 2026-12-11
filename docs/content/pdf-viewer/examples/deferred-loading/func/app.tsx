import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { Skeleton } from '@progress/kendo-react-indicators';
import { PDFViewer } from '@progress/kendo-react-pdf-viewer';
import './styles.css';

const pdfUrl = 'https://demos.telerik.com/kendo-angular-ui/assets/pdfviewer/sample.pdf';
const viewerHeight = 500;

export default function App() {
    const [preview, setPreview] = React.useState(false);
    const [failed, setFailed] = React.useState(false);

    if (failed) {
        return <p role="alert">Failed to load the PDF document.</p>;
    }

    if (preview) {
        return (
            <PDFViewer
                url={pdfUrl}
                style={{ height: viewerHeight }}
                onError={() => setFailed(true)}
                onRenderLoader={(loader) =>
                    loader && <div className="pdf-preview-loading" role="status">Loading PDF document...</div>
                }
            />
        );
    }

    return (
        <div className="pdf-preview" onClick={() => setPreview(true)}>
            <Skeleton shape="rectangle" animation={{ type: 'pulse' }} style={{ width: '100%', height: viewerHeight }} />
            <div className="pdf-preview-trigger">
                <Button themeColor="primary" size="large">Preview Document</Button>
                <span className="pdf-preview-hint">Click anywhere to load the document</span>
            </div>
        </div>
    );
}
