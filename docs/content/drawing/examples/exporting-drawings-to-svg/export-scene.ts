import { exportSVG } from '@progress/kendo-drawing';
import { saveAs } from '@progress/kendo-file-saver';
import { CertificateColors, CertificateData, buildCertificateScene } from './draw-scene';

function fileSlug(data: CertificateData): string {
    return data.recipientName.trim().toLowerCase().replace(/\s+/g, '-') || 'certificate';
}

export function exportScene(data: CertificateData, colors: CertificateColors): void {
    exportSVG(buildCertificateScene(data, colors)).then((dataUri) => {
        saveAs(dataUri, `${fileSlug(data)}.svg`);
    });
}
