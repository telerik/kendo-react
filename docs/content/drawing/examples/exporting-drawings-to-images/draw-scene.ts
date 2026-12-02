import { Circle, Group, Path, Text, geometry } from '@progress/kendo-drawing';
const { Rect, Circle: GeoCircle } = geometry;

export interface CertificateData {
    recipientName: string;
    courseName: string;
    issuedOn: string;
    credentialId: string;
}

export interface CertificateColors {
    border: string;
    accent: string;
    onAccent: string;
    text: string;
    subtleText: string;
}

export const CERTIFICATE_WIDTH = 480;
export const CERTIFICATE_HEIGHT = 300;

// Uses a canvas 2D context to measure text so titles can be centered on the certificate.
function measureTextWidth(content: string, font: string): number {
    const context = document.createElement('canvas').getContext('2d');
    if (!context) {
        return approxTextWidth(content, font);
    }
    context.font = font;
    return context.measureText(content).width;
}

// Falls back to a character-count estimate when a 2D canvas context isn't available.
function approxTextWidth(content: string, font: string): number {
    const fontSize = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? '13');
    return content.length * fontSize * 0.55;
}

function centeredText(content: string, font: string, color: string, centerX: number, y: number): Text {
    const width = measureTextWidth(content, font);
    return new Text(content, [centerX - width / 2, y], {
        font,
        fill: { color }
    });
}

function drawSeal(group: Group, center: number[], colors: CertificateColors): void {
    const [cx, cy] = center;
    const radius = 26;

    // Ribbon tails sit behind the seal circle
    group.append(
        new Path({ fill: { color: colors.accent }, stroke: { color: 'none' } })
            .moveTo(cx - 12, cy + radius - 6)
            .lineTo(cx - 20, cy + radius + 24)
            .lineTo(cx - 3, cy + radius + 9)
            .close()
    );
    group.append(
        new Path({ fill: { color: colors.accent }, stroke: { color: 'none' } })
            .moveTo(cx + 12, cy + radius - 6)
            .lineTo(cx + 20, cy + radius + 24)
            .lineTo(cx + 3, cy + radius + 9)
            .close()
    );

    group.append(
        new Circle(new GeoCircle([cx, cy], radius), {
            fill: { color: colors.accent },
            stroke: { color: colors.onAccent, width: 2 }
        })
    );

    group.append(
        new Path({ stroke: { color: colors.onAccent, width: 3 } })
            .moveTo(cx - 11, cy)
            .lineTo(cx - 3, cy + 9)
            .lineTo(cx + 13, cy - 9)
    );
}

// Builds the certificate artwork so it can be rendered on-screen and exported as an image.
export function buildCertificateScene(data: CertificateData, colors: CertificateColors): Group {
    const group = new Group();
    const centerX = CERTIFICATE_WIDTH / 2;
    const titleFont = 'bold 20px "Segoe UI", Arial, sans-serif';
    const bodyFont = '13px "Segoe UI", Arial, sans-serif';
    const nameFont = 'italic bold 26px "Segoe UI", Arial, sans-serif';
    const courseFont = 'bold 17px "Segoe UI", Arial, sans-serif';
    const footerFont = '11px "Segoe UI", Arial, sans-serif';

    group.append(
        Path.fromRect(new Rect([0, 0], [CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT]), {
            fill: { color: '#ffffff' },
            stroke: { color: 'none' }
        })
    );
    group.append(
        Path.fromRect(new Rect([10, 10], [CERTIFICATE_WIDTH - 20, CERTIFICATE_HEIGHT - 20]), {
            stroke: { color: colors.border, width: 2 }
        })
    );

    group.append(centeredText('CERTIFICATE OF ACHIEVEMENT', titleFont, colors.accent, centerX, 50));

    group.append(centeredText('This certifies that', bodyFont, colors.subtleText, centerX, 88));
    group.append(centeredText(data.recipientName, nameFont, colors.text, centerX, 108));
    group.append(centeredText('has successfully completed the course', bodyFont, colors.subtleText, centerX, 150));
    group.append(centeredText(data.courseName, courseFont, colors.text, centerX, 172));

    group.append(
        Path.fromPoints(
            [
                [centerX - 90, 200],
                [centerX + 90, 200]
            ],
            { stroke: { color: colors.border, width: 1 } }
        )
    );

    group.append(
        new Text(`Issued: ${data.issuedOn}`, [40, 222], { font: footerFont, fill: { color: colors.subtleText } })
    );
    group.append(
        new Text(`Credential ID: ${data.credentialId}`, [40, 240], {
            font: footerFont,
            fill: { color: colors.subtleText }
        })
    );

    drawSeal(group, [CERTIFICATE_WIDTH - 80, 225], colors);
    group.append(
        centeredText(
            'VERIFIED',
            'bold 10px "Segoe UI", Arial, sans-serif',
            colors.subtleText,
            CERTIFICATE_WIDTH - 80,
            275
        )
    );

    return group;
}
