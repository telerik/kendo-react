import * as React from 'react';
import {
    TreeList,
    TreeListCell,
    createDataTree,
    mapTree,
    extendDataItem,
    filterBy,
    orderBy,
    treeToFlat,
    getSelectedState,
    TreeListColumnProps,
    TreeListCellProps,
    TreeListExpandChangeEvent,
    TreeListSortChangeEvent,
    TreeListSelectionChangeEvent,
    TreeListHeaderSelectionChangeEvent,
    TreeListSelectionCell,
    TreeListHeaderSelectionCell,
    TreeListColumnResizeEvent,
    TreeListColumnReorderEvent,
    TreeListColumnMenuFilterChangeEvent,
    TreeListPageChangeEvent,
    TreeListToolbar
} from '@progress/kendo-react-treelist';
import { Pager, PagerProps, ColumnMenuTextColumn, ColumnMenuDateColumn } from '@progress/kendo-react-data-tools';
import { ExcelExport } from '@progress/kendo-react-excel-export';
import { TreeListPDFExport } from '@progress/kendo-react-pdf';
import { Button } from '@progress/kendo-react-buttons';
import { TextBox, TextBoxChangeEvent, InputPrefix } from '@progress/kendo-react-inputs';
import { Loader } from '@progress/kendo-react-indicators';
import { SvgIcon, getter } from '@progress/kendo-react-common';
import { searchIcon, filePdfIcon, fileExcelIcon } from '@progress/kendo-svg-icons';
import { CompositeFilterDescriptor, SortDescriptor } from '@progress/kendo-data-query';
import employeesFlat from './shared-tl-flat-data';
import { Employee } from './shared-tl-interfaces';
import './styles.css';

const DATA_ITEM_KEY: string = 'id';
const SUB_ITEMS_FIELD: string = 'employees';
const EXPAND_FIELD: string = 'expanded';
const SELECTED_FIELD: string = 'selected';
const idGetter = getter(DATA_ITEM_KEY);

const dataTree: Employee[] = createDataTree(
    employeesFlat,
    (item) => item.id,
    (item) => item.reportsTo,
    SUB_ITEMS_FIELD
);

const DEFAULT_EXPANDED_DEPTH: number = 3;

const collectDefaultExpandedIds = (items: Employee[], depth: number = 0, ids: number[] = []): number[] => {
    items.forEach((item) => {
        const children = item[SUB_ITEMS_FIELD] as Employee[] | undefined;
        if (children?.length && depth < DEFAULT_EXPANDED_DEPTH) {
            ids.push(item.id);
            collectDefaultExpandedIds(children, depth + 1, ids);
        }
    });
    return ids;
};

const defaultExpandedIds: number[] = collectDefaultExpandedIds(dataTree);

const photoUrl = (id: number): string => `https://demos.telerik.com/kendo-ui/content/web/treelist/people/${id}.jpg`;

const EmployeeNameCell = (props: TreeListCellProps) => (
    <TreeListCell
        {...props}
        render={(defaultRendering) => {
            if (!defaultRendering) {
                return defaultRendering;
            }
            const [icons] = defaultRendering.props.children as unknown as [React.ReactNode, React.ReactNode];
            return React.cloneElement(
                defaultRendering,
                undefined,
                <span className="employee-name-cell">
                    {icons}
                    <img className="employee-photo" src={photoUrl(props.dataItem.id)} alt={props.dataItem.name} />
                    <span>{props.dataItem.name}</span>
                </span>
            );
        }}
    />
);

const SearchPrefix = () => (
    <InputPrefix>
        <SvgIcon icon={searchIcon} />
    </InputPrefix>
);

const TreeListPager = (props: PagerProps) => <Pager {...props} previousNext={true} buttonCount={5} />;

const columns: TreeListColumnProps[] = [
    {
        field: SELECTED_FIELD,
        width: '50px',
        cell: TreeListSelectionCell,
        headerCell: TreeListHeaderSelectionCell
    },
    {
        title: 'Team Member',
        children: [
            {
                field: 'name',
                title: 'Name',
                width: '260px',
                expandable: true,
                cell: EmployeeNameCell,
                columnMenu: ColumnMenuTextColumn
            },
            { field: 'position', title: 'Job Title', width: '220px', columnMenu: ColumnMenuTextColumn }
        ]
    },
    {
        title: 'Details',
        children: [
            {
                field: 'hireDate',
                title: 'Hire Date',
                width: '150px',
                format: '{0:MM/dd/yyyy}',
                columnMenu: ColumnMenuDateColumn
            },
            { field: 'phone', title: 'Phone', width: '160px', columnMenu: ColumnMenuTextColumn }
        ]
    }
];

const exportColumns: TreeListColumnProps[] = [
    {
        title: 'Team Member',
        children: [
            { field: 'name', title: 'Name' },
            { field: 'position', title: 'Job Title' }
        ]
    },
    {
        title: 'Details',
        children: [
            { field: 'hireDate', title: 'Hire Date', format: '{0:MM/dd/yyyy}' },
            { field: 'phone', title: 'Phone' }
        ]
    }
];

const headerSelectionValue = (data: Employee[], selectedState: { [id: string]: boolean | number[] }): boolean => {
    let allSelected = true;
    mapTree(data, SUB_ITEMS_FIELD, (item) => {
        allSelected = allSelected && Boolean(selectedState[idGetter(item)]);
        return item;
    });
    return allSelected;
};

const App = () => {
    const [expandedState, setExpandedState] = React.useState<{ [id: number]: boolean }>(
        defaultExpandedIds.reduce((acc, id) => ({ ...acc, [id]: true }), {})
    );
    const [selectedState, setSelectedState] = React.useState<{ [id: string]: boolean | number[] }>({});
    const [sort, setSort] = React.useState<SortDescriptor[]>([]);
    const [searchValue, setSearchValue] = React.useState<string>('');
    const [treeListColumns, setTreeListColumns] = React.useState<TreeListColumnProps[]>(columns);
    const [page, setPage] = React.useState<{ skip: number; take: number }>({ skip: 0, take: 15 });
    const [isExporting, setIsExporting] = React.useState<boolean>(false);
    const [columnMenuFilter, setColumnMenuFilter] = React.useState<CompositeFilterDescriptor[]>([]);

    const excelExportRef = React.useRef<any>(null);
    const pdfExportRef = React.useRef<any>(null);

    const onExpandChange = React.useCallback(
        (event: TreeListExpandChangeEvent) => {
            setExpandedState({ ...expandedState, [idGetter(event.dataItem)]: !event.value });
        },
        [expandedState]
    );

    const onSortChange = (event: TreeListSortChangeEvent) => {
        setSort(event.sort);
    };

    const onSelectionChange = React.useCallback(
        (event: TreeListSelectionChangeEvent) => {
            const newSelectedState = getSelectedState({
                event,
                selectedState,
                dataItemKey: DATA_ITEM_KEY
            });
            setSelectedState(newSelectedState);
        },
        [selectedState]
    );

    const onHeaderSelectionChange = React.useCallback((event: TreeListHeaderSelectionChangeEvent) => {
        const checkboxElement: any = event.syntheticEvent.target;
        const checked: boolean = checkboxElement.checked;
        const newSelectedState = {};
        event.dataItems.forEach((item) => {
            newSelectedState[idGetter(item)] = checked;
        });
        setSelectedState(newSelectedState);
    }, []);

    const onColumnResize = (event: TreeListColumnResizeEvent) => {
        if (event.end) {
            setTreeListColumns(event.columns);
        }
    };

    const onColumnReorder = (event: TreeListColumnReorderEvent) => {
        setTreeListColumns(event.columns);
    };

    const onPageChange = (event: TreeListPageChangeEvent) => {
        setPage({ skip: event.skip, take: event.take });
    };

    const onSearchChange = (event: TextBoxChangeEvent) => {
        setSearchValue(String(event.value ?? ''));
        setPage({ skip: 0, take: page.take });
    };

    const onColumnMenuFilterChange = (event: TreeListColumnMenuFilterChangeEvent) => {
        setColumnMenuFilter(event.filter);
        setPage({ skip: 0, take: page.take });
    };

    const processData = () => {
        const searchFilter: CompositeFilterDescriptor | undefined = searchValue
            ? {
                  logic: 'or',
                  filters: [
                      { field: 'name', operator: 'contains', value: searchValue, ignoreCase: true },
                      { field: 'position', operator: 'contains', value: searchValue, ignoreCase: true },
                      { field: 'phone', operator: 'contains', value: searchValue, ignoreCase: true }
                  ]
              }
            : undefined;

        const filters: CompositeFilterDescriptor[] = searchFilter
            ? [...columnMenuFilter, searchFilter]
            : columnMenuFilter;
        let data = filters.length ? filterBy(dataTree, filters, SUB_ITEMS_FIELD) : dataTree;
        data = sort.length ? orderBy(data, sort, SUB_ITEMS_FIELD) : data;

        return mapTree(data, SUB_ITEMS_FIELD, (item) =>
            extendDataItem(item, SUB_ITEMS_FIELD, {
                [EXPAND_FIELD]: expandedState[idGetter(item)],
                [SELECTED_FIELD]: selectedState[idGetter(item)]
            })
        );
    };

    const exportExcel = () => {
        setIsExporting(true);
        excelExportRef.current?.save(treeToFlat(processData(), EXPAND_FIELD, SUB_ITEMS_FIELD), exportColumns);
    };

    const onExcelExportComplete = () => {
        setIsExporting(false);
    };

    const exportPdf = () => {
        setIsExporting(true);
        pdfExportRef.current?.save(undefined, undefined, () => setIsExporting(false));
    };

    const data = processData();
    const columnsWithSelection = treeListColumns.map((column) =>
        column.field === SELECTED_FIELD
            ? { ...column, headerSelectionValue: headerSelectionValue(data, selectedState) }
            : column
    );

    const treeList = (
        <TreeList
            style={{ height: '500px' }}
            data={data}
            dataItemKey={DATA_ITEM_KEY}
            expandField={EXPAND_FIELD}
            subItemsField={SUB_ITEMS_FIELD}
            selectedField={SELECTED_FIELD}
            onExpandChange={onExpandChange}
            onSelectionChange={onSelectionChange}
            onHeaderSelectionChange={onHeaderSelectionChange}
            sortable={true}
            sort={sort}
            onSortChange={onSortChange}
            resizable={true}
            onColumnResize={onColumnResize}
            reorderable={true}
            onColumnReorder={onColumnReorder}
            columnMenuFilter={columnMenuFilter}
            onColumnMenuFilterChange={onColumnMenuFilterChange}
            pager={TreeListPager}
            skip={page.skip}
            take={page.take}
            onPageChange={onPageChange}
            columns={columnsWithSelection}
            toolbar={
                <TreeListToolbar>
                    <TextBox
                        style={{ width: 220 }}
                        rounded={'full'}
                        placeholder="Search all columns..."
                        value={searchValue}
                        onChange={onSearchChange}
                        prefix={SearchPrefix}
                    />
                    <span className="k-spacer" />
                    <Button svgIcon={filePdfIcon} onClick={exportPdf}>
                        Export to PDF
                    </Button>
                    <Button svgIcon={fileExcelIcon} onClick={exportExcel}>
                        Export to Excel
                    </Button>
                </TreeListToolbar>
            }
        />
    );

    return (
        <div style={{ position: 'relative' }}>
            <ExcelExport ref={excelExportRef} onExportComplete={onExcelExportComplete}>
                {treeList}
                <TreeListPDFExport ref={pdfExportRef} fileName="Employees.pdf">
                    {treeList}
                </TreeListPDFExport>
            </ExcelExport>
            {isExporting && (
                <Loader
                    size={'large'}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%,-50%)'
                    }}
                    type={'infinite-spinner'}
                />
            )}
        </div>
    );
};

export default App;
