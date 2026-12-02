import * as React from 'react';

import { HeaderThElement } from '@progress/kendo-react-data-tools';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';
import products from './products.json';

const DATA_ITEM_KEY = 'ProductID';

const App = () => {
    const [select, setSelect] = React.useState({});

    const onSelectionChange = React.useCallback((event) => {
        setSelect(event.select);
    }, []);

    const EmptyHeaderCell = (props) => <HeaderThElement columnId={props.thProps?.columnId || ''} {...props.thProps} />;

    return (
        <Grid
            data={products}
            style={{ height: '400px' }}
            dataItemKey={DATA_ITEM_KEY}
            select={select}
            selectable={{
                enabled: true,
                drag: false,
                cell: false,
                mode: 'multiple'
            }}
            onSelectionChange={onSelectionChange}
        >
            <Column columnType="checkbox" cells={{ headerCell: EmptyHeaderCell }} />
            <Column field="ProductName" title="Product Name" width="300px" />
            <Column field="UnitsInStock" title="Units In Stock" />
            <Column field="UnitsOnOrder" title="Units On Order" />
            <Column field="ReorderLevel" title="Reorder Level" />
        </Grid>
    );
};

export default App;
