import './style.css';

import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';
import { ExcelExport } from '@progress/kendo-react-excel-export';
import {
    Grid,
    GridColumn as Column,
    GridHeaderSelectionChangeEvent,
    GridSelectionChangeEvent,
    GridToolbar,
    GridToolbarSpacer,
    GridSearchBox
} from '@progress/kendo-react-grid';
import { GridPDFExport } from '@progress/kendo-react-pdf';
import { getSelectedState, SelectDescriptor } from '@progress/kendo-react-data-tools';
import { fileExcelIcon, filePdfIcon } from '@progress/kendo-svg-icons';

import {
    BudgetCell,
    ColumnMenu,
    EngagementCell,
    PersonCell,
    RatingCell,
    StatusCell,
    CountryCell
} from './custom-cells';
import { employees } from './employees';

const DATA_ITEM_KEY = 'id';
const SEARCH_FIELDS = ['full_name', 'job_title', 'budget', 'phone', 'address'];

const onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === ' ') {
        event.stopPropagation();
    }
};

const App = () => {
    const [select, setSelect] = React.useState<SelectDescriptor>({});
    const excelExport = React.useRef<ExcelExport>(null);
    const pdfExport = React.useRef<GridPDFExport>(null);

    const onSelectionChange = (event: GridSelectionChangeEvent) => {
        setSelect((selectedState) =>
            getSelectedState({
                event: { ...event, ctrlKey: !event.shiftKey || event.ctrlKey },
                selectedState,
                dataItemKey: DATA_ITEM_KEY
            })
        );
    };
    const onHeaderSelectionChange = (event: GridHeaderSelectionChangeEvent) => setSelect(event.select);

    const exportExcel = () => {
        if (excelExport.current) {
            excelExport.current.save();
        }
    };

    const exportPDF = () => {
        if (pdfExport.current) {
            pdfExport.current.save();
        }
    };

    const grid = (
        <Grid
            style={{ height: '600px' }}
            dataItemKey={DATA_ITEM_KEY}
            data={employees}
            autoProcessData={true}
            selectable={{ enabled: true, mode: 'multiple', drag: false }}
            select={select}
            onSelectionChange={onSelectionChange}
            onHeaderSelectionChange={onHeaderSelectionChange}
            sortable={true}
            groupable={true}
            reorderable={true}
            resizable={true}
            navigatable={true}
            pageable={{ type: 'numeric' }}
            defaultTake={20}
            defaultSkip={0}
            searchFields={SEARCH_FIELDS}
        >
            <GridToolbar>
                <GridSearchBox
                    style={{ width: 250 }}
                    rounded="full"
                    placeholder="Search in all columns..."
                    onKeyDown={onSearchKeyDown}
                />
                <GridToolbarSpacer />
                <Button type="button" themeColor="base" svgIcon={fileExcelIcon} onClick={exportExcel}>
                    Export to Excel
                </Button>
                <Button type="button" themeColor="base" svgIcon={filePdfIcon} onClick={exportPDF}>
                    Export to PDF
                </Button>
            </GridToolbar>
            <Column
                columnType="checkbox"
                width="45px"
                headerClassName="text-center"
                className="text-center"
                filterable={false}
                groupable={false}
                resizable={false}
            />
            <Column title="Employee" groupable={false} sortable={false}>
                <Column
                    field="full_name"
                    title="Contact Name"
                    width="220px"
                    columnMenu={ColumnMenu}
                    cells={{ data: PersonCell }}
                />
                <Column field="job_title" title="Job Title" width="280px" columnMenu={ColumnMenu} />
                <Column
                    field="country"
                    title="Country"
                    width="130px"
                    className="text-center"
                    resizable={false}
                    columnMenu={ColumnMenu}
                    cells={{ data: CountryCell }}
                />
                <Column
                    field="is_online"
                    title="Status"
                    width="100px"
                    className="text-center"
                    resizable={false}
                    filter="boolean"
                    columnMenu={ColumnMenu}
                    cells={{ data: StatusCell }}
                />
            </Column>
            <Column title="Performance" groupable={false} sortable={false}>
                <Column
                    field="rating"
                    title="Rating"
                    width="240px"
                    resizable={false}
                    filter="numeric"
                    columnMenu={ColumnMenu}
                    cells={{ data: RatingCell }}
                />
                <Column
                    field="target"
                    title="Engagement"
                    width="230px"
                    resizable={false}
                    filter="numeric"
                    columnMenu={ColumnMenu}
                    cells={{ data: EngagementCell }}
                />
                <Column
                    field="budget"
                    title="Budget"
                    width="180px"
                    filter="numeric"
                    columnMenu={ColumnMenu}
                    cells={{ data: BudgetCell }}
                />
            </Column>
            <Column title="Contacts" groupable={false} sortable={false}>
                <Column field="phone" title="Phone" width="200px" columnMenu={ColumnMenu} />
                <Column field="address" title="Address" width="260px" columnMenu={ColumnMenu} />
            </Column>
        </Grid>
    );

    return (
        <>
            <ExcelExport ref={excelExport} data={employees} fileName="Employees.xlsx">
                {grid}
            </ExcelExport>
            <GridPDFExport ref={pdfExport} margin="1cm" repeatHeaders={true} fileName="Employees.pdf">
                {grid}
            </GridPDFExport>
        </>
    );
};

export default App;
