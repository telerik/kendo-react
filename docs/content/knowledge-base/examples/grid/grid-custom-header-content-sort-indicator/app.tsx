import * as React from 'react';
import { HeaderThElement } from '@progress/kendo-react-data-tools';
import { SvgIcon } from '@progress/kendo-react-common';
import { Grid, GridColumn as Column, GridCustomHeaderCellProps } from '@progress/kendo-react-grid';
import { checkCircleIcon } from '@progress/kendo-svg-icons';

interface FileRecord {
    id: number;
    status: string;
    fileName: string;
}

const files: FileRecord[] = [
    { id: 1, status: 'Approved', fileName: 'annual-report.pdf' },
    { id: 2, status: 'In review', fileName: 'product-plan.xlsx' },
    { id: 3, status: 'Pending', fileName: 'brand-guidelines.docx' },
    { id: 4, status: 'Approved', fileName: 'release-notes.txt' }
];

const FileStatusHeaderCell = (props: Readonly<GridCustomHeaderCellProps>) => {
    const clickProps = props.onClick ? { onClick: props.onClick } : {};

    return (
        <HeaderThElement columnId={props.thProps?.columnId || ''} {...props.thProps}>
            <span className="k-cell-inner">
                <span className="k-link" {...clickProps}>
                    <SvgIcon
                        icon={checkCircleIcon}
                        aria-hidden={true}
                        style={{ color: '#2e7d32', marginInlineEnd: 4 }}
                    />
                    <span className="k-sr-only">{props.title || props.field}</span>
                    {props.sortIcon}
                </span>
                {props.columnMenu}
            </span>
            {props.resizer}
        </HeaderThElement>
    );
};

const App = () => (
    <Grid
        style={{ height: '420px' }}
        data={files}
        dataItemKey="id"
        autoProcessData={true}
        sortable={true}
        defaultSort={[{ field: 'status', dir: 'asc' }]}
        resizable={true}
    >
        <Column
            field="status"
            title="File status"
            width="160px"
            sortable={true}
            cells={{ headerCell: FileStatusHeaderCell }}
        />
        <Column field="fileName" title="File name" />
    </Grid>
);

export default App;
