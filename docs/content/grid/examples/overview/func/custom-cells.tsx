import * as React from 'react';

import { ChartArea, ChartValueAxis, ChartValueAxisItem, Sparkline } from '@progress/kendo-react-charts';
import {
    GridColumnMenuColumnsChooser,
    GridColumnMenuFilter,
    GridColumnMenuProps,
    GridColumnMenuSort,
    GridColumnState,
    GridCustomCellProps
} from '@progress/kendo-react-grid';
import { Rating } from '@progress/kendo-react-inputs';
import flags from './flags.json';

const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
});
const photoBaseUrl = 'https://demos.telerik.com/kendo-angular-ui/assets/treelist/people';
const tooltip = { visible: false };
const seriesDefaults = {
    labels: { background: 'none', visible: true, format: '{0}%' }
};
const flagImages: Record<string, string> = flags;

const setChartSize = (chart: Sparkline | null) => {
    const svg = chart?.element?.querySelector('svg');
    if (svg) {
        // PDF rasterization needs intrinsic SVG dimensions, not percentage styles.
        const { width, height } = svg.getBoundingClientRect();
        svg.setAttribute('width', String(width));
        svg.setAttribute('height', String(height));
    }
};

export const ColumnMenu = (props: GridColumnMenuProps) => {
    const columnsState = props.columnsState ?? [];
    const leafColumns = columnsState.flatMap((column) => column.children ?? [column]).filter((column) => column.field);

    const onColumnsStateChange = (updatedColumns: GridColumnState[]) => {
        props.onColumnsStateChange?.(
            columnsState.map((column) => ({
                ...column,
                children: column.children?.map(
                    (child) => updatedColumns.find((updated) => updated.id === child.id) ?? child
                )
            }))
        );
    };

    return (
        <div>
            <GridColumnMenuSort {...props} />
            <GridColumnMenuColumnsChooser
                {...props}
                columnsState={leafColumns}
                onColumnsStateChange={onColumnsStateChange}
            />
            <GridColumnMenuFilter {...props} />
        </div>
    );
};

export const PersonCell = (props: GridCustomCellProps) => {
    const { dataItem } = props;
    return (
        <td {...props.tdProps}>
            <span className="customer-photo">
                <img
                    src={`${photoBaseUrl}/${dataItem.img_id}.jpg`}
                    width="32"
                    height="32"
                    alt={dataItem.full_name}
                />
            </span>
            <span className="customer-name">{dataItem.full_name}</span>
        </td>
    );
};

export const CountryCell = (props: GridCustomCellProps) => {
    const { dataItem } = props;
    return (
        <td {...props.tdProps}>
            <img
                className="flag"
                src={flagImages[dataItem.country.toLowerCase()]}
                width="30"
                height="20"
                alt={`${dataItem.country} flag`}
            />
        </td>
    );
};

export const StatusCell = (props: GridCustomCellProps) => {
    const { dataItem } = props;
    const online = dataItem.is_online === true;
    return (
        <td {...props.tdProps}>
            <span className={`badge ${online ? 'badge-online' : 'badge-offline'}`}>
                {online ? 'Online' : 'Offline'}
            </span>
        </td>
    );
};

export const RatingCell = (props: GridCustomCellProps) => {
    const { dataItem } = props;
    return (
        <td {...props.tdProps}>
            <Rating
                value={dataItem.rating}
                readonly={true}
                precision="half"
                ariaLabel={`Rating: ${dataItem.rating} out of 5`}
            />
        </td>
    );
};

const EngagementChart = React.memo(({ value }: { value: number }) => {
    const data = React.useMemo(() => [value], [value]);

    return (
        <Sparkline
            ref={setChartSize}
            data={data}
            type="bar"
            tooltip={tooltip}
            transitions={false}
            seriesDefaults={seriesDefaults}
            style={{ pointerEvents: 'none' }}
        >
            <ChartArea opacity={0} width={200} />
            <ChartValueAxis>
                <ChartValueAxisItem min={0} max={130} />
            </ChartValueAxis>
        </Sparkline>
    );
});

export const EngagementCell = (props: GridCustomCellProps) => {
    return (
        <td {...props.tdProps}>
            <EngagementChart value={props.dataItem.target} />
        </td>
    );
};

export const BudgetCell = (props: GridCustomCellProps) => {
    const { dataItem } = props;
    const negativeBudget = dataItem.budget < 0;
    return (
        <td {...props.tdProps}>
            <span className={negativeBudget ? 'red text-bold' : undefined}>
                {currencyFormatter.format(dataItem.budget)}
            </span>
        </td>
    );
};
