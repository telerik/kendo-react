import * as React from 'react';
import { Grid, GridColumn, GridDataStateChangeEvent } from '@progress/kendo-react-grid';
import { process, SortDescriptor, State } from '@progress/kendo-data-query';

interface Order {
    OrderID: number;
    ShipName: string;
    OrderDate: Date;
    OrderMonth: string;
}

const formatMonthYear = (date: Date): string =>
    `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;

const orders: Order[] = [
    { OrderID: 1, ShipName: 'Vins et alcools Chevalier', OrderDate: new Date(2024, 11, 5) },
    { OrderID: 2, ShipName: 'Toms Spezialitäten', OrderDate: new Date(2025, 0, 18) },
    { OrderID: 3, ShipName: 'Hanari Carnes', OrderDate: new Date(2023, 2, 9) },
    { OrderID: 4, ShipName: 'Victuailles en stock', OrderDate: new Date(2025, 2, 27) },
    { OrderID: 5, ShipName: 'Suprêmes délices', OrderDate: new Date(2024, 1, 14) },
    { OrderID: 6, ShipName: 'Chop-suey Chinese', OrderDate: new Date(2023, 10, 30) }
].map((order) => ({ ...order, OrderMonth: formatMonthYear(order.OrderDate) }));

const compareByOrderDate = (a: Order, b: Order, dir: SortDescriptor['dir']): number => {
    const direction = dir === 'desc' ? -1 : 1;
    return direction * (a.OrderDate.getTime() - b.OrderDate.getTime());
};

const withDateCompare = (sort: SortDescriptor[] = []): SortDescriptor[] =>
    sort.map((descriptor) =>
        descriptor.field === 'OrderMonth'
            ? { ...descriptor, compare: (a: Order, b: Order) => compareByOrderDate(a, b, descriptor.dir) }
            : descriptor
    );

const initialDataState: State = {
    sort: withDateCompare([{ field: 'OrderMonth', dir: 'asc' }])
};

const App = () => {
    const [dataState, setDataState] = React.useState<State>(initialDataState);

    const handleDataStateChange = (event: GridDataStateChangeEvent) => {
        setDataState({ ...event.dataState, sort: withDateCompare(event.dataState.sort) });
    };

    return (
        <Grid
            style={{ height: '360px' }}
            data={process(orders, dataState)}
            sortable={true}
            filterable={true}
            {...dataState}
            onDataStateChange={handleDataStateChange}
        >
            <GridColumn field="OrderID" title="ID" width="80px" filterable={false} />
            <GridColumn field="ShipName" title="Ship Name" />
            <GridColumn field="OrderMonth" title="Order Month" filter="text" />
        </Grid>
    );
};

export default App;
