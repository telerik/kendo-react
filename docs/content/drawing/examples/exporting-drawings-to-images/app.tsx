import * as React from 'react';
import { Surface, exportImage } from '@progress/kendo-drawing';
import { saveAs } from '@progress/kendo-file-saver';
import { Button } from '@progress/kendo-react-buttons';
import { Input } from '@progress/kendo-react-inputs';
import { Label } from '@progress/kendo-react-labels';

import {
    CERTIFICATE_HEIGHT,
    CERTIFICATE_WIDTH,
    CertificateColors,
    CertificateData,
    buildCertificateScene
} from './draw-scene';

import './styles.css';

// Reads the primary/border theme colors so the certificate matches the active Kendo swatch.
function readColors(): CertificateColors {
    const styles = getComputedStyle(document.documentElement);
    return {
        border: styles.getPropertyValue('--kendo-color-border').trim(),
        accent: styles.getPropertyValue('--kendo-color-primary').trim(),
        onAccent: styles.getPropertyValue('--kendo-color-on-primary').trim(),
        text: styles.getPropertyValue('--kendo-color-on-app-surface').trim(),
        subtleText: styles.getPropertyValue('--kendo-color-subtle').trim()
    };
}

function fileSlug(data: CertificateData): string {
    return data.recipientName.trim().toLowerCase().replace(/\s+/g, '-') || 'certificate';
}

const App = () => {
    const surfaceRef = React.useRef<HTMLDivElement | null>(null);
    const surface = React.useRef<Surface | null>(null);
    const colors = React.useRef<CertificateColors | null>(null);
    const [data, setData] = React.useState<CertificateData>({
        recipientName: 'Jordan Blake',
        courseName: 'Advanced React Development',
        issuedOn: 'March 3, 2026',
        credentialId: 'KND-88214'
    });

    const redraw = (nextData: CertificateData) => {
        if (!surface.current || !colors.current) {
            return;
        }
        surface.current.clear();
        surface.current.draw(buildCertificateScene(nextData, colors.current));
    };

    React.useEffect(() => {
        surface.current = Surface.create(surfaceRef.current as HTMLDivElement);
        colors.current = readColors();
        redraw(data);

        return () => {
            surface.current?.destroy();
        };
    }, []);

    const onFieldChange = (field: keyof CertificateData, value: string) => {
        const nextData = { ...data, [field]: value };
        setData(nextData);
        redraw(nextData);
    };

    const onExportClick = () => {
        if (!colors.current) {
            return;
        }
        exportImage(buildCertificateScene(data, colors.current)).then((dataUri) => {
            saveAs(dataUri, `${fileSlug(data)}.png`);
        });
    };

    return (
        <div className="certificate-demo">
            <form className="certificate-form">
                <div className="certificate-fields">
                    <div className="certificate-field">
                        <Label editorId="recipientName">Recipient name</Label>
                        <Input
                            id="recipientName"
                            value={data.recipientName}
                            onChange={(e) => onFieldChange('recipientName', e.value)}
                        />
                    </div>
                    <div className="certificate-field">
                        <Label editorId="courseName">Course name</Label>
                        <Input
                            id="courseName"
                            value={data.courseName}
                            onChange={(e) => onFieldChange('courseName', e.value)}
                        />
                    </div>
                </div>
                <Button type="button" themeColor="primary" onClick={onExportClick}>
                    Download as PNG
                </Button>
            </form>
            <div className="certificate-surface-wrapper">
                <div
                    ref={surfaceRef}
                    role="img"
                    aria-label={`Certificate of achievement preview for ${data.recipientName}`}
                    style={{ width: CERTIFICATE_WIDTH, height: CERTIFICATE_HEIGHT }}
                />
            </div>
        </div>
    );
};

export default App;
