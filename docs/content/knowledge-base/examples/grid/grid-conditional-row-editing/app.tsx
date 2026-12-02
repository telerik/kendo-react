import * as React from 'react';
import { Grid, GridColumn as Column, GridEditChangeEvent, GridItemChangeEvent } from '@progress/kendo-react-grid';
import { EditDescriptor } from '@progress/kendo-react-data-tools';

interface Product {
    ProductID: number;
    ProductName: string;
    UnitsInStock: number;
    Discontinued: boolean;
}

const DATA_ITEM_KEY = 'ProductID';

const initialData: Product[] = [
    { ProductID: 1, ProductName: 'Chai', UnitsInStock: 39, Discontinued: false },
    { ProductID: 2, ProductName: 'Chang', UnitsInStock: 17, Discontinued: false },
    { ProductID: 3, ProductName: 'Aniseed Syrup', UnitsInStock: 13, Discontinued: true },
    { ProductID: 4, ProductName: "Chef Anton's Cajun Seasoning", UnitsInStock: 53, Discontinued: false },
    { ProductID: 5, ProductName: "Chef Anton's Gumbo Mix", UnitsInStock: 0, Discontinued: true }
];

const isEditable = (item: Product) => !item.Discontinued;

const App = () => {
    const [data, setData] = React.useState<Product[]>(initialData);
    const [edit, setEdit] = React.useState<EditDescriptor>({});

    const handleEditChange = (event: GridEditChangeEvent) => {
        const editableIds = new Set(data.filter(isEditable).map((item) => String(item[DATA_ITEM_KEY])));
        const allowedEdit = Object.fromEntries(Object.entries(event.edit).filter(([id]) => editableIds.has(id)));

        setEdit(allowedEdit);
    };

    const handleItemChange = (event: GridItemChangeEvent) => {
        if (event.field) {
            setData((prevData) =>
                prevData.map((item) =>
                    item.ProductID === event.dataItem.ProductID ? { ...item, [event.field!]: event.value } : item
                )
            );
        }
    };

    return (
        <Grid
            style={{ height: '320px' }}
            data={data}
            dataItemKey={DATA_ITEM_KEY}
            edit={edit}
            editable={{ mode: 'incell' }}
            onEditChange={handleEditChange}
            onItemChange={handleItemChange}
        >
            <Column field="ProductID" title="Id" width="60px" editable={false} />
            <Column field="ProductName" title="Product Name" width="260px" />
            <Column field="UnitsInStock" title="Units In Stock" editor="numeric" />
            <Column field="Discontinued" editor="boolean" />
        </Grid>
    );
};

export default App;
