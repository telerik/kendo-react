import { Path, Text, Group, Rect, geometry, pdf } from '@progress/kendo-drawing';
import { TextOptions } from '@progress/kendo-drawing/dist/npm/shapes/text';
import { PDFOptions } from '@progress/kendo-drawing/pdf';
import { saveAs } from '@progress/kendo-file-saver';
import { InvoiceData, InvoiceLineItem, invoice, lineTotal, subtotal, taxAmount, totalDue } from './invoice-data';

const { exportPDF } = pdf;

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN = 48;
const CONTENT_RIGHT = PAGE_WIDTH - MARGIN;

const COLOR_BRAND = '#1a237e';
const COLOR_TEXT = '#26293b';
const COLOR_MUTED = '#6b6f82';
const COLOR_BORDER = '#d0d3e0';
const COLOR_ROW_ALT = '#f3f4f8';

const currency = (value: number): string => `$${value.toFixed(2)}`;

// Arial renders narrow characters (period, comma, space) at roughly half the width of digits,
// so a flat per-character factor drifts the right edge as string length changes.
const NARROW_CHARS = new Set([',', '.', ' ', "'", ':', ';']);
const approxTextWidth = (text: string, fontSize: number): number =>
    [...text].reduce((width, char) => width + (NARROW_CHARS.has(char) ? 0.28 : 0.56) * fontSize, 0);

const rightAlignedText = (
    content: string,
    rightEdge: number,
    y: number,
    fontSize: number,
    options: TextOptions
): Text => new Text(content, [rightEdge - approxTextWidth(content, fontSize), y], options);

function drawHeader(data: InvoiceData): Group {
    const group = new Group();

    const band = new Rect(new geometry.Rect([0, 0], [PAGE_WIDTH, 108]), { fill: { color: COLOR_BRAND } });

    const companyName = new Text(data.company.name, [MARGIN, 28], {
        font: 'bold 20px Arial',
        fill: { color: '#ffffff' }
    });
    const companyAddress = new Text(`${data.company.address.join(', ')} · ${data.company.email}`, [MARGIN, 56], {
        font: '10px Arial',
        fill: { color: '#ffffff', opacity: 0.85 }
    });

    const invoiceLabel = rightAlignedText('INVOICE', CONTENT_RIGHT, 26, 22, {
        font: 'bold 22px Arial',
        fill: { color: '#ffffff' }
    });
    const invoiceNumber = rightAlignedText(`No. ${data.number}`, CONTENT_RIGHT, 56, 11, {
        font: '11px Arial',
        fill: { color: '#ffffff', opacity: 0.85 }
    });
    const invoiceDates = rightAlignedText(`Issued ${data.issueDate} · Due ${data.dueDate}`, CONTENT_RIGHT, 72, 10, {
        font: '10px Arial',
        fill: { color: '#ffffff', opacity: 0.85 }
    });

    group.append(band, companyName, companyAddress, invoiceLabel, invoiceNumber, invoiceDates);
    return group;
}

function drawBillingDetails(data: InvoiceData): Group {
    const group = new Group();

    const billToLabel = new Text('BILL TO', [MARGIN, 142], { font: 'bold 10px Arial', fill: { color: COLOR_MUTED } });
    const clientName = new Text(data.client.name, [MARGIN, 158], {
        font: 'bold 12px Arial',
        fill: { color: COLOR_TEXT }
    });
    const clientAddress = new Text(data.client.address.join(', '), [MARGIN, 174], {
        font: '10px Arial',
        fill: { color: COLOR_MUTED }
    });

    const termsLabel = new Text('PAYMENT TERMS', [320, 142], { font: 'bold 10px Arial', fill: { color: COLOR_MUTED } });
    const terms = new Text(data.paymentTerms, [320, 158], { font: '10px Arial', fill: { color: COLOR_TEXT } });

    group.append(billToLabel, clientName, clientAddress, termsLabel, terms);
    return group;
}

const TABLE_TOP = 214;
const ROW_HEIGHT = 24;
const COL_QTY_RIGHT = 330;
const COL_PRICE_RIGHT = 430;
const COL_AMOUNT_RIGHT = 530;

function drawItemsTable(items: InvoiceLineItem[]): Group {
    const group = new Group();

    const headerBackground = new Rect(new geometry.Rect([MARGIN, TABLE_TOP], [CONTENT_RIGHT - MARGIN, 26]), {
        fill: { color: COLOR_ROW_ALT }
    });
    const headerFont: TextOptions = { font: 'bold 9px Arial', fill: { color: COLOR_MUTED } };
    const headerLabelY = TABLE_TOP + 9;

    group.append(
        headerBackground,
        new Text('DESCRIPTION', [MARGIN + 8, headerLabelY], headerFont),
        rightAlignedText('QTY', COL_QTY_RIGHT, headerLabelY, 9, headerFont),
        rightAlignedText('UNIT PRICE', COL_PRICE_RIGHT, headerLabelY, 9, headerFont),
        rightAlignedText('AMOUNT', COL_AMOUNT_RIGHT, headerLabelY, 9, headerFont)
    );

    const rowFont: TextOptions = { font: '10px Arial', fill: { color: COLOR_TEXT } };

    items.forEach((item, index) => {
        const rowTop = TABLE_TOP + 26 + index * ROW_HEIGHT;
        const textY = rowTop + 8;

        if (index % 2 === 1) {
            group.append(
                new Rect(new geometry.Rect([MARGIN, rowTop], [CONTENT_RIGHT - MARGIN, ROW_HEIGHT]), {
                    fill: { color: COLOR_ROW_ALT, opacity: 0.5 }
                })
            );
        }

        group.append(
            new Text(item.description, [MARGIN + 8, textY], rowFont),
            rightAlignedText(String(item.quantity), COL_QTY_RIGHT, textY, 10, rowFont),
            rightAlignedText(currency(item.unitPrice), COL_PRICE_RIGHT, textY, 10, rowFont),
            rightAlignedText(currency(lineTotal(item)), COL_AMOUNT_RIGHT, textY, 10, rowFont)
        );
    });

    return group;
}

const TOTALS_COL_LEFT = 320;
const TOTALS_LABEL_X = TOTALS_COL_LEFT + 8;

function drawTotals(data: InvoiceData, tableBottom: number): Group {
    const group = new Group();

    const divider = new Path({ stroke: { color: COLOR_BORDER, width: 1 } })
        .moveTo(MARGIN, tableBottom)
        .lineTo(CONTENT_RIGHT, tableBottom);

    const labelOptions: TextOptions = { font: '10px Arial', fill: { color: COLOR_MUTED } };
    const valueOptions: TextOptions = { font: '10px Arial', fill: { color: COLOR_TEXT } };
    const totalOptions: TextOptions = { font: 'bold 11px Arial', fill: { color: COLOR_BRAND } };

    const subtotalY = tableBottom + 20;
    const taxY = subtotalY + 18;
    const totalY = taxY + 26;

    const totalBackground = new Rect(
        new geometry.Rect([TOTALS_COL_LEFT, totalY - 10], [CONTENT_RIGHT - TOTALS_COL_LEFT, 28]),
        {
            fill: { color: COLOR_ROW_ALT }
        }
    );

    group.append(
        divider,
        new Text('Subtotal', [TOTALS_LABEL_X, subtotalY], labelOptions),
        rightAlignedText(currency(subtotal(data.items)), COL_AMOUNT_RIGHT, subtotalY, 10, valueOptions),
        new Text(`Tax (${(data.taxRate * 100).toFixed(1)}%)`, [TOTALS_LABEL_X, taxY], labelOptions),
        rightAlignedText(currency(taxAmount(data.items, data.taxRate)), COL_AMOUNT_RIGHT, taxY, 10, valueOptions),
        totalBackground,
        new Text('Total Due', [TOTALS_LABEL_X, totalY], totalOptions),
        rightAlignedText(currency(totalDue(data.items, data.taxRate)), COL_AMOUNT_RIGHT, totalY, 11, totalOptions)
    );

    return group;
}

function drawFooter(data: InvoiceData): Group {
    const group = new Group();
    const footerTop = PAGE_HEIGHT - 90;

    const divider = new Path({ stroke: { color: COLOR_BORDER, width: 1 } })
        .moveTo(MARGIN, footerTop)
        .lineTo(CONTENT_RIGHT, footerTop);
    const thanks = new Text('Thank you for your business!', [MARGIN, footerTop + 18], {
        font: 'bold 11px Arial',
        fill: { color: COLOR_TEXT }
    });
    const notes = new Text(data.notes, [MARGIN, footerTop + 36], {
        font: '9px Arial',
        fill: { color: COLOR_MUTED }
    });

    group.append(divider, thanks, notes);
    return group;
}

export function exportInvoice(data: InvoiceData = invoice): void {
    const page = new Group();
    const tableBottom = TABLE_TOP + 26 + data.items.length * ROW_HEIGHT;

    page.append(
        drawHeader(data),
        drawBillingDetails(data),
        drawItemsTable(data.items),
        drawTotals(data, tableBottom),
        drawFooter(data)
    );

    const options: PDFOptions = {
        paperSize: 'A4',
        title: `Invoice ${data.number}`,
        author: data.company.name,
        subject: 'Invoice',
        keywords: 'invoice, billing'
    };

    exportPDF(page, options).then((fileContent) => {
        saveAs(fileContent, `invoice-${data.number}.pdf`);
    });
}
