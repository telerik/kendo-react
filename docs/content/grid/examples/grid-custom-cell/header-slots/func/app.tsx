import * as React from 'react';

import {
    Grid,
    GridColumn as Column,
    GridColumnMenuFilter,
    GridCustomHeaderCellProps
} from '@progress/kendo-react-grid';
import { HeaderThElement } from '@progress/kendo-react-data-tools';
import { SvgIcon } from '@progress/kendo-react-common';
import { starIcon } from '@progress/kendo-svg-icons';

import products from './products';

const highlightedFields = new Set(['ProductName', 'UnitPrice']);

const CustomHeaderCell = (props: GridCustomHeaderCellProps) => {
    const isHighlighted = props.field ? highlightedFields.has(props.field) : false;
    const clickProps = props.onClick ? { onClick: props.onClick } : {};

    return (
        <HeaderThElement columnId={props.thProps?.columnId || ''} {...props.thProps}>
            <span className="k-cell-inner">
                <span className="k-link" {...clickProps}>
                    {isHighlighted && <SvgIcon icon={starIcon} style={{ marginInlineEnd: 4, color: '#ff6358' }} />}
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
        <Grid
            style={{ height: '420px' }}
            data={products}
            dataItemKey="ProductID"
            autoProcessData={true}
            sortable={true}
            filterable={false}
            resizable={true}
            cells={{ headerCell: CustomHeaderCell }}
        >
            <Column field="ProductID" title="ID" width="80px" />
            <Column field="ProductName" title="Product Name" columnMenu={GridColumnMenuFilter} />
            <Column field="UnitPrice" title="Unit Price" filter="numeric" columnMenu={GridColumnMenuFilter} />
            <Column field="UnitsInStock" title="Units In Stock" filter="numeric" />
            <Column field="Category.CategoryName" title="Category Name" />
        </Grid>
    );
};

export default App;
