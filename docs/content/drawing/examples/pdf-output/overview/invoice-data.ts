export interface InvoiceLineItem {
    description: string;
    quantity: number;
    unitPrice: number;
}

export interface InvoiceData {
    number: string;
    issueDate: string;
    dueDate: string;
    paymentTerms: string;
    company: {
        name: string;
        address: string[];
        email: string;
    };
    client: {
        name: string;
        address: string[];
    };
    items: InvoiceLineItem[];
    taxRate: number;
    notes: string;
}

export const invoice: InvoiceData = {
    number: 'INV-2049',
    issueDate: 'September 2, 2026',
    dueDate: 'October 2, 2026',
    paymentTerms: 'Net 30 — due within 30 days of the issue date',
    company: {
        name: 'Skyline Analytics Inc.',
        address: ['221 Harbor View Drive, Suite 400', 'Seattle, WA 98101'],
        email: 'billing@skylineanalytics.com'
    },
    client: {
        name: 'Meridian Retail Group',
        address: ['48 Commerce Plaza', 'Austin, TX 78701']
    },
    items: [
        { description: 'Analytics Platform — Enterprise Plan (Monthly)', quantity: 1, unitPrice: 1200 },
        { description: 'Additional User Seats', quantity: 15, unitPrice: 25 },
        { description: 'Data Onboarding & Integration Services', quantity: 8, unitPrice: 150 },
        { description: 'Priority Support Package', quantity: 1, unitPrice: 300 }
    ],
    taxRate: 0.075,
    notes: 'Please include the invoice number with your payment. Late payments are subject to a 1.5% monthly fee.'
};

export const lineTotal = (item: InvoiceLineItem): number => item.quantity * item.unitPrice;

export const subtotal = (items: InvoiceLineItem[]): number => items.reduce((sum, item) => sum + lineTotal(item), 0);

export const taxAmount = (items: InvoiceLineItem[], taxRate: number): number => subtotal(items) * taxRate;

export const totalDue = (items: InvoiceLineItem[], taxRate: number): number =>
    subtotal(items) + taxAmount(items, taxRate);
