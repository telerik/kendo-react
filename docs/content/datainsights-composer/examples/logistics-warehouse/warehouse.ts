import { applyDataOperations } from '@progress/kendo-react-datainsights-composer';
import type { DatAInsightsConfig, FieldDescriptor } from '@progress/kendo-react-datainsights-composer';

// In a real app, this data stays on the server and is never sent to the browser or to the AI service.

export interface LogisticsDeliveryRow {
    DeliveryId: number;
    Date: string;
    Month: string;
    Zone: string;
    Driver: string;
    Vehicle: string;
    Route: string;
    TrafficLevel: 'Low' | 'Medium' | 'High' | 'Severe';
    ScheduledMinutes: number;
    ActualMinutes: number;
    DelayMinutes: number;
    IsDelayed: boolean;
    AvgZoneDelayThisMonth: number;
    AvgZoneDelayPrevMonth: number;
    DelayIncreasePct: number;
}

export const WAREHOUSE_MONTHS = ['2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09'];

const ZONES = [
    'North Loop',
    'Riverside',
    'Harbor District',
    'Eastgate',
    'Old Town',
    'Westfield',
    'Airport Corridor',
    'Southbank',
    'Uptown',
    'Industrial Park'
];

const DRIVERS = [
    'Alex Turner',
    'Jamie Ortiz',
    'Sam Whitfield',
    'Morgan Blake',
    'Riley Novak',
    'Casey Holt',
    'Drew Farrell',
    'Jordan Pace',
    'Taylor Reyes',
    'Cameron Voss',
    'Avery Lund',
    'Quinn Brasher',
    'Reese Calder',
    'Skyler Doyle',
    'Emerson Vail',
    'Peyton Marsh',
    'Rowan Estep',
    'Hayden Croft',
    'Dakota Shane',
    'Marlowe Finch'
];

const VEHICLES = Array.from({ length: 40 }, (_, i) => `VAN-${String(i + 1).padStart(2, '0')}`);
const ROUTES = Array.from({ length: 25 }, (_, i) => `RT-${String(i + 1).padStart(3, '0')}`);
const TRAFFIC_LEVELS: LogisticsDeliveryRow['TrafficLevel'][] = ['Low', 'Medium', 'High', 'Severe'];

/* eslint-disable no-bitwise */
// A seeded random generator, so the data is the same on every reload.
function mulberry32(seed: number): () => number {
    let a = seed;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function generateLogisticsWarehouseRows(): LogisticsDeliveryRow[] {
    const rng = mulberry32(20260917);

    const zoneMonthlyAvgDelay: Record<string, number[]> = {};
    ZONES.forEach((zone, zoneIndex) => {
        const base = 5 + (zoneIndex % 5) * 2;
        const trendPerMonth = zoneIndex % 3 === 0 ? 1.8 : zoneIndex % 3 === 1 ? 0.3 : -0.6;
        zoneMonthlyAvgDelay[zone] = WAREHOUSE_MONTHS.map((_, monthIndex) =>
            Math.max(1, base + trendPerMonth * monthIndex + (rng() - 0.5) * 2)
        );
    });

    const rows: LogisticsDeliveryRow[] = [];
    let nextId = 1;

    WAREHOUSE_MONTHS.forEach((month, monthIndex) => {
        ZONES.forEach((zone) => {
            const avgThisMonth = zoneMonthlyAvgDelay[zone][monthIndex];
            const avgPrevMonth = monthIndex === 0 ? avgThisMonth : zoneMonthlyAvgDelay[zone][monthIndex - 1];
            const increasePct = avgPrevMonth > 0 ? ((avgThisMonth - avgPrevMonth) / avgPrevMonth) * 100 : 0;
            const deliveryCount = 220 + Math.floor(rng() * 80);

            for (let i = 0; i < deliveryCount; i++) {
                const scheduledMinutes = 20 + Math.floor(rng() * 60);
                const noise = (rng() - 0.35) * avgThisMonth * 2.2;
                const delayMinutes = Math.round(Math.max(-10, noise));
                const day = 1 + Math.floor(rng() * 28);

                rows.push({
                    DeliveryId: nextId++,
                    Date: `${month}-${String(day).padStart(2, '0')}`,
                    Month: month,
                    Zone: zone,
                    Driver: DRIVERS[Math.floor(rng() * DRIVERS.length)],
                    Vehicle: VEHICLES[Math.floor(rng() * VEHICLES.length)],
                    Route: ROUTES[Math.floor(rng() * ROUTES.length)],
                    TrafficLevel: TRAFFIC_LEVELS[Math.floor(rng() * TRAFFIC_LEVELS.length)],
                    ScheduledMinutes: scheduledMinutes,
                    ActualMinutes: scheduledMinutes + delayMinutes,
                    DelayMinutes: delayMinutes,
                    IsDelayed: delayMinutes > 0,
                    AvgZoneDelayThisMonth: Math.round(avgThisMonth * 10) / 10,
                    AvgZoneDelayPrevMonth: Math.round(avgPrevMonth * 10) / 10,
                    DelayIncreasePct: Math.round(increasePct * 10) / 10
                });
            }
        });
    });

    return rows;
}

export const CURRENT_MONTH = '2026-09';
export const PREVIOUS_MONTH = '2026-08';

export const logisticsFields: FieldDescriptor[] = [
    { name: 'DeliveryId', type: 'number', label: 'Delivery ID', description: 'Unique identifier of the delivery' },
    { name: 'Date', type: 'date', label: 'Date', description: 'Date of the delivery' },
    {
        name: 'Month',
        type: 'string',
        label: 'Month',
        description: `Year-month of the delivery (YYYY-MM). Current month: ${CURRENT_MONTH}. Previous month: ${PREVIOUS_MONTH}.`
    },
    { name: 'Zone', type: 'string', label: 'Delivery Zone', description: 'Geographic zone where the delivery takes place' },
    { name: 'Driver', type: 'string', label: 'Driver', description: 'Name of the driver assigned to the delivery' },
    { name: 'Vehicle', type: 'string', label: 'Vehicle', description: 'Identifier of the vehicle assigned to the delivery' },
    { name: 'Route', type: 'string', label: 'Route', description: 'Identifier of the delivery route' },
    { name: 'TrafficLevel', type: 'string', label: 'Traffic Level', description: 'One of Low, Medium, High, Severe.' },
    { name: 'ScheduledMinutes', type: 'number', label: 'Scheduled Minutes', description: 'Scheduled duration of the delivery in minutes' },
    { name: 'ActualMinutes', type: 'number', label: 'Actual Minutes', description: 'Actual duration of the delivery in minutes' },
    {
        name: 'DelayMinutes',
        type: 'number',
        label: 'Delay (minutes)',
        description: 'Actual minus scheduled minutes for this delivery; negative means early.'
    },
    {
        name: 'IsDelayed',
        type: 'boolean',
        label: 'Delayed',
        description: 'True when DelayMinutes is greater than 0.'
    },
    {
        name: 'DelayIncreasePct',
        type: 'number',
        label: 'Delay Increase %',
        description:
            "Precomputed percentage change in this zone's average delay for this row's month compared to the " +
            'previous month (positive means delays got worse). Constant across every row sharing the same Zone ' +
            'and Month, so average it grouped by Zone to compare zones for a given month.'
    }
];

const warehouseRows: LogisticsDeliveryRow[] = generateLogisticsWarehouseRows();

export const WAREHOUSE_ROW_COUNT = warehouseRows.length;

type WarehouseDatasetConfig = NonNullable<Parameters<typeof applyDataOperations>[1]>;

const WAREHOUSE_RESULT_CAP = 4000;

export interface WarehouseQueryResult {
    rows: object[];
    matchedRowCount: number;
    returnedRowCount: number;
    elapsedMs: number;
}

function extractDatasetConfig(config: DatAInsightsConfig): WarehouseDatasetConfig | undefined {
    if (config.componentType === 'Gauge') {
        const filter = config.config.filter;
        return filter ? { filter } : undefined;
    }
    return config.config.dataset;
}

export function runWarehouseQuery(configs: DatAInsightsConfig[]): WarehouseQueryResult {
    const start = performance.now();
    const resultRows = new Map<number, LogisticsDeliveryRow>();
    let matchedRowCount = 0;

    for (const config of configs) {
        const dataset = extractDatasetConfig(config);
        const matched = applyDataOperations(warehouseRows, dataset);
        matchedRowCount += matched.length;

        const capped = dataset?.take != null ? matched : matched.slice(0, WAREHOUSE_RESULT_CAP);
        for (const row of capped) {
            resultRows.set(row.DeliveryId, row);
        }
    }

    return {
        rows: Array.from(resultRows.values()),
        matchedRowCount,
        returnedRowCount: resultRows.size,
        elapsedMs: Math.round(performance.now() - start)
    };
}
