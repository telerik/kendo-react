import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';
import { Grid, GridColumn, GridToolbar } from '@progress/kendo-react-grid';

const products = [
    {
        ProductName: 'Name',
        ProductID: 1,
        Category: 'Category',
        UnitPrice: 10,
        UnitsInStock: 2
    }
];

const COLUMN_STATE_STORAGE_KEY = 'grid-columns-state';
const columnConfig = [
    { id: 'product-id', field: 'ProductID', width: 200 },
    { id: 'product-name', field: 'ProductName', width: 200 },
    { id: 'category', field: 'Category', width: 200 },
    { id: 'unit-price', field: 'UnitPrice', width: 200 },
    { id: 'units-in-stock', field: 'UnitsInStock', width: 200 }
];

const createInitialColumnsState = (config) =>
    config.map((column, orderIndex) => ({
        id: column.id,
        field: column.field,
        width: column.width,
        orderIndex
    }));

const readColumnsState = (config) => {
    const value = localStorage.getItem(COLUMN_STATE_STORAGE_KEY);

    if (!value) {
        return createInitialColumnsState(config);
    }

    try {
        return JSON.parse(value);
    } catch {
        return createInitialColumnsState(config);
    }
};

const useGridColumns = (config) => {
    const [columnsState, setColumnsState] = React.useState(() => readColumnsState(config));

    const columns = React.useMemo(() => config, [config]);

    const onColumnsStateChange = React.useCallback((event) => {
        setColumnsState(event.columnsState);
    }, []);

    const saveColumnState = React.useCallback(() => {
        localStorage.setItem(COLUMN_STATE_STORAGE_KEY, JSON.stringify(columnsState));
    }, [columnsState]);

    const loadColumnState = React.useCallback(() => {
        setColumnsState(readColumnsState(config));
    }, [config]);

    const resetColumnOrder = React.useCallback(() => {
        setColumnsState(createInitialColumnsState(config));
    }, [config]);

    return { columns, columnsState, onColumnsStateChange, saveColumnState, loadColumnState, resetColumnOrder };
};

const App = () => {
    const { columns, columnsState, onColumnsStateChange, saveColumnState, loadColumnState, resetColumnOrder } =
        useGridColumns(columnConfig);

    return (
        <Grid
            style={{ height: '400px' }}
            columnsState={columnsState}
            onColumnsStateChange={onColumnsStateChange}
            data={products}
            reorderable={true}
            resizable={true}
        >
            <GridToolbar>
                <Button onClick={saveColumnState}>Save Column State</Button>
                <Button onClick={loadColumnState}>Load Column State</Button>
                <Button onClick={resetColumnOrder}>Restore Initial Order</Button>
            </GridToolbar>
            {columns.map((column) => (
                <GridColumn key={column.id} {...column} />
            ))}
        </Grid>
    );
};

export default App;
