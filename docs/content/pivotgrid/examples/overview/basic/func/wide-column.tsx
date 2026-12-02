import * as React from 'react';
import { PivotGridColumn, PivotGridColumnProps, PivotGridColumnHandle } from '@progress/kendo-react-pivotgrid';

export const NarrowColumn = React.forwardRef<PivotGridColumnHandle, PivotGridColumnProps>((props) => {
    return <PivotGridColumn {...props} style={{ width: 140 }} />;
});

export const WideColumn = React.forwardRef<PivotGridColumnHandle, PivotGridColumnProps>((props) => {
    return <PivotGridColumn {...props} style={{ width: 200 }} />;
});
