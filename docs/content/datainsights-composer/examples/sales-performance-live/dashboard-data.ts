import type { DatasetDescriptor, FieldDescriptor } from '@progress/kendo-react-datainsights-composer';
import salesOrders from './sales_orders.json';
import salesTargets from './sales_targets.json';

export interface SalesOrder {
    OrderID: string;
    OrderDate: string;
    Product: string;
    ProductCategory: string;
    Region: string;
    Country: string;
    Quantity: number;
    UnitPrice: number;
    Revenue: number;
    OrderStatus: string;
}

export interface Period {
    text: string;
    from: string;
    to: string;
}

export const DATASET_ID = salesOrders.key;

export const periods: Period[] = [
    { text: 'All time', from: '2025-01-01', to: '2026-12-31' },
    { text: '2026 year to date', from: '2026-01-01', to: '2026-12-31' },
    { text: '2025', from: '2025-01-01', to: '2025-12-31' }
];

export const currencyFormat = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
});
export const numberFormat = new Intl.NumberFormat('en-US');

const orders = salesOrders.rows as SalesOrder[];
const regionColors = ['#282f89', '#3d57d8', '#7b72f0', '#43c6b6', '#9cc7f5'];
const statusColors: Record<string, string> = {
    Completed: '#282f89',
    Shipped: '#3d57d8',
    Processing: '#9cc7f5',
    Cancelled: '#eb0249',
    Returned: '#f5a3b8'
};

const isValidOrder = (order: SalesOrder) => order.OrderStatus !== 'Cancelled' && order.OrderStatus !== 'Returned';

const monthLabel = (month: string) =>
    new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

const addTo = (map: Map<string, number>, key: string, value: number) => map.set(key, (map.get(key) ?? 0) + value);

export const getDashboard = (period: Period) => {
    const inPeriod = orders.filter((order) => order.OrderDate >= period.from && order.OrderDate <= period.to);
    const valid = inPeriod.filter(isValidOrder);
    const revenueByMonth = new Map<string, number>();
    const ordersByMonth = new Map<string, number>();
    const revenueByRegion = new Map<string, number>();
    const revenueByProduct = new Map<string, number>();
    const ordersByStatus = new Map<string, number>();

    inPeriod.forEach((order) => addTo(ordersByStatus, order.OrderStatus, 1));

    valid.forEach((order) => {
        const month = order.OrderDate.slice(0, 7);
        addTo(revenueByMonth, month, order.Revenue);
        addTo(ordersByMonth, month, 1);
        addTo(revenueByRegion, order.Region, order.Revenue);
        addTo(revenueByProduct, order.Product, order.Revenue);
    });

    const months = [...revenueByMonth.keys()].sort((a, b) => a.localeCompare(b));
    const latest = months.at(-1) ?? '';
    const previous = months.at(-2) ?? '';
    const latestRevenue = revenueByMonth.get(latest) ?? 0;
    const previousRevenue = revenueByMonth.get(previous) ?? 0;
    const totalRevenue = valid.reduce((sum, order) => sum + order.Revenue, 0);

    return {
        totalRevenue,
        totalOrders: valid.length,
        averageOrderValue: valid.length ? totalRevenue / valid.length : 0,
        growth: previousRevenue ? (latestRevenue - previousRevenue) / previousRevenue : 0,
        growthHint: previous ? `${monthLabel(latest)} vs. ${monthLabel(previous)}` : 'Not enough data',
        unitsSold: valid.reduce((sum, order) => sum + order.Quantity, 0),
        lostRate: inPeriod.length ? (inPeriod.length - valid.length) / inPeriod.length : 0,
        monthly: months.map((month) => ({
            month: monthLabel(month),
            revenue: revenueByMonth.get(month) ?? 0,
            orders: ordersByMonth.get(month) ?? 0
        })),
        topProducts: [...revenueByProduct]
            .map(([product, revenue]) => ({ product, revenue }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 6),
        statuses: Object.keys(statusColors)
            .filter((status) => ordersByStatus.has(status))
            .map((status) => ({ status, orders: ordersByStatus.get(status) ?? 0, color: statusColors[status] })),
        regions: [...revenueByRegion].map(([region, revenue], index) => ({
            region,
            revenue,
            color: regionColors[index % regionColors.length]
        })),
        orders: [...inPeriod]
            .sort((a, b) => b.OrderDate.localeCompare(a.OrderDate) || b.OrderID.localeCompare(a.OrderID))
            .map((order) => {
                const [year, month, day] = order.OrderDate.split('-').map(Number);
                return { ...order, OrderDate: new Date(year, month - 1, day) };
            })
    };
};

interface SalesTarget {
    Region: string;
    Quarter: string;
    TargetRevenue: number;
    ActualRevenue: number;
}

const targetRows = salesTargets.rows as SalesTarget[];

export const getTargets = (period: Period) => {
    const rows = targetRows.filter(
        (row) => row.Quarter.slice(0, 4) >= period.from.slice(0, 4) && row.Quarter.slice(0, 4) <= period.to.slice(0, 4)
    );
    const byQuarter = new Map<string, { target: number; actual: number }>();
    const byRegion = new Map<string, { target: number; actual: number }>();
    const addRow = (map: Map<string, { target: number; actual: number }>, key: string, row: SalesTarget) => {
        const total = map.get(key) ?? { target: 0, actual: 0 };
        map.set(key, { target: total.target + row.TargetRevenue, actual: total.actual + row.ActualRevenue });
    };

    rows.forEach((row) => {
        addRow(byQuarter, row.Quarter, row);
        addRow(byRegion, row.Region, row);
    });

    const target = rows.reduce((sum, row) => sum + row.TargetRevenue, 0);
    const actual = rows.reduce((sum, row) => sum + row.ActualRevenue, 0);

    return {
        target,
        actual,
        attainment: target ? actual / target : 0,
        quarters: [...byQuarter]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([quarter, totals]) => ({ quarter, ...totals })),
        regions: [...byRegion]
            .map(([region, totals]) => ({
                region,
                attainment: totals.target ? (totals.actual / totals.target) * 100 : 0
            }))
            .sort((a, b) => b.attainment - a.attainment)
            .map((item) => ({ ...item, color: item.attainment >= 100 ? '#1b8a5a' : '#eb0249' }))
    };
};

// Same valid orders as the dashboard, so the Composer totals match the KPIs.
// The Composer groups dates by UTC month, so the order dates are created as UTC midnight.
export const reportDataset: DatasetDescriptor = {
    id: DATASET_ID,
    label: salesOrders.label,
    description: `${salesOrders.description} Cancelled and returned orders are not included.`,
    fields: (salesOrders.fields as FieldDescriptor[]).map((field) =>
        field.name === 'OrderStatus'
            ? { ...field, description: 'Processing, Shipped or Completed. Cancelled and returned orders are excluded' }
            : field
    ),
    data: orders
        .filter(isValidOrder)
        .map((order) => ({ ...order, OrderDate: new Date(`${order.OrderDate}T00:00:00Z`) }))
};

export const targetsDataset: DatasetDescriptor = {
    id: salesTargets.key,
    label: salesTargets.label,
    description: salesTargets.description,
    fields: salesTargets.fields as FieldDescriptor[],
    data: salesTargets.rows
};
