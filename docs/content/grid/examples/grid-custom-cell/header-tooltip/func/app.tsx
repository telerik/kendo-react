import * as React from 'react';

import {
    Grid,
    GridColumn as Column,
    GridColumnMenuFilter,
    GridCustomHeaderCellProps
} from '@progress/kendo-react-grid';
import { HeaderThElement } from '@progress/kendo-react-data-tools';
import { Tooltip } from '@progress/kendo-react-tooltip';

import products from './products';

const columnDescriptions: Record<string, string> = {
    ProductID: 'Unique identifier of the product',
    ProductName: 'Name of the product as shown in the catalog',
    UnitPrice: 'Price of a single unit in USD',
    UnitsInStock: 'Number of units currently available in the warehouse'
};

const TooltipHeaderCell = (props: GridCustomHeaderCellProps) => {
    const description = props.field ? columnDescriptions[props.field] : undefined;
    const clickProps = props.onClick ? { onClick: props.onClick } : {};

    return (
        <HeaderThElement columnId={props.thProps?.columnId || ''} {...props.thProps} title={description}>
            <span className="k-cell-inner">
                <span className="k-link" {...clickProps}>
                    {props.titleElement}
                    {props.sortIcon}
                </span>
                {props.columnMenu}
            </span>
            {props.resizer}
        </HeaderThElement>
    );
};

const App = () => {
    return (
        <Tooltip anchorElement="target" position="top" parentTitle={true} showOption={{ hover: true, focus: true }}>
            <Grid
                style={{ height: '420px', marginTop: '30px' }}
                data={products}
                dataItemKey="ProductID"
                autoProcessData={true}
                sortable={true}
                resizable={true}
                navigatable={true}
                cells={{ headerCell: TooltipHeaderCell }}
            >
                <Column field="ProductID" title="ID" width="80px" />
                <Column field="ProductName" title="Product Name" columnMenu={GridColumnMenuFilter} />
                <Column field="UnitPrice" title="Unit Price" filter="numeric" columnMenu={GridColumnMenuFilter} />
                <Column field="UnitsInStock" title="Units In Stock" filter="numeric" />
            </Grid>
        </Tooltip>
    );
};

export default App;
