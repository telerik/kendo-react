export class InvoiceRow {
    public productName: string;
    public unitPrice: number;
    public qty: number;

    constructor(productName: string, unitPrice: number, qty: number) {
        this.productName = productName;
        this.unitPrice = unitPrice;
        this.qty = qty;
    }

    public get total(): number {
        return this.unitPrice * this.qty;
    }
}
