import * as React from 'react';
import {
    Grid,
    GridColumn,
    GridToolbar,
    GridDataStateChangeEvent,
    GridFilterChangeEvent,
    GridColumnState,
    GridColumnsStateChangeEvent
} from '@progress/kendo-react-grid';
import { Button } from '@progress/kendo-react-buttons';

import { CompositeFilterDescriptor, DataResult, process, SortDescriptor } from '@progress/kendo-data-query';
import orders from './gd-orders';

interface GridState extends DataResult {
    sort?: SortDescriptor[];
    take?: number;
    skip?: number;
    filter?: CompositeFilterDescriptor;
}

const initialColumnsState: GridColumnState[] = [
    { id: 'customerID', field: 'customerID', width: 200, orderIndex: 0 },
    { id: 'orderDate', field: 'orderDate', width: 200, orderIndex: 1 },
    { id: 'shipName', field: 'shipName', width: 200, orderIndex: 2 },
    { id: 'freight', field: 'freight', width: 200, orderIndex: 3 },
    { id: 'shippedDate', field: 'shippedDate', width: 200, orderIndex: 4 },
    { id: 'employeeID', field: 'employeeID', width: 200, orderIndex: 5 },
    { id: 'orderID', field: 'orderID', width: 200, orderIndex: 6 }
];

const createInitialColumnsState = () => initialColumnsState.map((column) => ({ ...column }));

const App = () => {
    const formattedOrders = orders.map((order) => {
        const orderDate = order.orderDate && order.orderDate.substring(0, 10);
        const shippedDate = order.shippedDate && order.shippedDate.substring(0, 10);
        return { ...order, orderDate, shippedDate };
    });

    const [dataState, setDataState] = React.useState<GridState>({
        data: formattedOrders,
        total: formattedOrders.length,
        filter: { logic: 'and', filters: [] },
        skip: 0,
        take: 20,
        sort: [{ field: 'orderDate', dir: 'desc' }]
    });

    const columns = initialColumnsState.map(({ orderIndex, ...column }) => column);
    const [columnsState, setColumnsState] = React.useState(createInitialColumnsState);

    const saveStateToLocalStorage = () => {
        const state = {
            dataState,
            columnsState
        };
        localStorage.setItem('gridState', JSON.stringify(state));
    };

    const loadStateFromLocalStorage = () => {
        const savedState = localStorage.getItem('gridState');
        if (savedState) {
            const { dataState: savedDataState, columnsState: savedColumns } = JSON.parse(savedState);
            setDataState(savedDataState);
            setColumnsState(savedColumns);
        }
    };

    const onColumnsStateChange = (event: GridColumnsStateChangeEvent) => {
        setColumnsState(event.columnsState);
    };

    const resetColumnsState = () => {
        setColumnsState(createInitialColumnsState());
    };

    const onDataStateChange = (event: GridDataStateChangeEvent) => {
        const { dataState } = event;
        if (dataState) {
            const { filter, sort, skip, take } = dataState;
            const updatedFilter = filter || dataState.filter;
            const updatedSkip = skip !== undefined ? skip : dataState.skip;
            const updatedTake = take !== undefined ? take : dataState.take;
            setDataState((prevState) => ({
                ...prevState,
                filter: updatedFilter,
                sort,
                skip: updatedSkip,
                take: updatedTake
            }));
        }
    };

    const onFilterChange = (event: GridFilterChangeEvent) => {
        const newFilter = event.filter ? { ...event.filter } : { logic: 'and', filters: [] };

        setDataState((prevState: any) => ({
            ...prevState,
            filter: newFilter
        }));
    };

    const onPageChange = (event: any) => {
        const newSkip = event.page.skip;
        const newTake = event.page.take;
        setDataState((prevState) => ({
            ...prevState,
            skip: newSkip,
            take: newTake
        }));
    };

    React.useEffect(() => {
        loadStateFromLocalStorage();
    }, []);

    const processedData = process(dataState.data, {
        filter: dataState.filter,
        sort: dataState.sort,
        skip: dataState.skip,
        take: dataState.take
    });

    return (
        <div>
            <Grid
                style={{ height: '700px' }}
                sortable={true}
                sort={dataState.sort}
                filterable={true}
                resizable={true}
                reorderable={true}
                pageable={{ buttonCount: 4, pageSizes: true }}
                data={processedData}
                filter={dataState.filter}
                onFilterChange={onFilterChange}
                columnsState={columnsState}
                onColumnsStateChange={onColumnsStateChange}
                onDataStateChange={onDataStateChange}
                skip={dataState.skip}
                take={dataState.take}
                onPageChange={onPageChange}
            >
                {columns.map((column) => {
                    return <GridColumn key={column.id} {...column} />;
                })}
                <GridToolbar>
                    <Button
                        title="Export to Excel"
                        themeColor={'primary'}
                        type="button"
                        onClick={saveStateToLocalStorage}
                    >
                        Save Data
                    </Button>
                    &nbsp;
                    <Button themeColor={'primary'} type="button" onClick={loadStateFromLocalStorage} title="Load Data">
                        Load Data
                    </Button>
                    &nbsp;
                    <Button
                        themeColor={'primary'}
                        type="button"
                        onClick={resetColumnsState}
                        title="Restore Initial Column Layout"
                    >
                        Restore Initial Column Layout
                    </Button>
                </GridToolbar>
            </Grid>
        </div>
    );
};

export default App;
