import * as React from 'react';
import { Grid, GridColumn } from '@progress/kendo-react-grid';
import type { GridCustomCellProps, GridDataStateChangeEvent } from '@progress/kendo-react-grid';
import { process } from '@progress/kendo-data-query';
import type { State } from '@progress/kendo-data-query';
import type { getDashboard } from './dashboard-data';

interface OrdersGridProps {
    orders: ReturnType<typeof getDashboard>['orders'];
}

const initialGridState: State = { skip: 0, take: 10 };

const StatusCell = (props: GridCustomCellProps) => {
    const status = String(props.dataItem.OrderStatus);
    return (
        <td {...props.tdProps}>
            <span className={`sales-demo-status sales-demo-status-${status.toLowerCase()}`}>{status}</span>
        </td>
    );
};

// Owns the grid state so paging and sorting do not re-render the rest of the dashboard.
export const OrdersGrid = ({ orders }: OrdersGridProps) => {
    const [gridState, setGridState] = React.useState<State>(initialGridState);
    const gridData = React.useMemo(() => process(orders, gridState), [orders, gridState]);

    React.useEffect(() => {
        setGridState((state) => ({ ...state, skip: 0 }));
    }, [orders]);

    return (
        <Grid
            data={gridData}
            {...gridState}
            sortable
            pageable={{ pageSizes: [10, 20, 50] }}
            onDataStateChange={(event: GridDataStateChangeEvent) => setGridState(event.dataState)}
            style={{ height: 620 }}
        >
            <GridColumn field="OrderID" title="Order ID" width="120px" />
            <GridColumn field="OrderDate" title="Order Date" filter="date" format="{0:d}" width="130px" />
            <GridColumn field="Product" title="Product" width="190px" />
            <GridColumn field="ProductCategory" title="Category" width="150px" />
            <GridColumn field="Country" title="Country" width="150px" />
            <GridColumn field="Region" title="Region" />
            <GridColumn
                field="Quantity"
                title="Qty"
                filter="numeric"
                width="90px"
                className="sales-demo-num"
                headerClassName="sales-demo-num"
            />
            <GridColumn
                field="UnitPrice"
                title="Unit Price"
                filter="numeric"
                format="{0:c2}"
                width="120px"
                className="sales-demo-num"
                headerClassName="sales-demo-num"
            />
            <GridColumn
                field="Revenue"
                title="Revenue"
                filter="numeric"
                format="{0:c2}"
                width="130px"
                className="sales-demo-num"
                headerClassName="sales-demo-num"
            />
            <GridColumn field="OrderStatus" title="Status" width="150px" cells={{ data: StatusCell }} />
        </Grid>
    );
};
