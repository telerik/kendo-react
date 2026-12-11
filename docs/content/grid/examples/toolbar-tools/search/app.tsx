import * as React from 'react';
import {
    Grid,
    GridColumn as Column,
    GridSearchBox,
    GridSearchBoxChangeEvent,
    GridSearchChangeEvent,
    GridToolbar
} from '@progress/kendo-react-grid';
import { CompositeFilterDescriptor, FilterDescriptor } from '@progress/kendo-data-query';
import products from './products';

const SEARCH_FIELDS = ['ProductName', 'QuantityPerUnit'];

const App = () => {
    const [searchText, setSearchText] = React.useState<string>('');
    const [search, setSearch] = React.useState<CompositeFilterDescriptor | undefined>(undefined);

    const handleSearchBoxChange = (event: GridSearchBoxChangeEvent) => {
        setSearchText(String(event.value ?? ''));
    };

    const handleSearchChange = (event: GridSearchChangeEvent) => {
        setSearch(event.search);
    };

    const searchedFields = search
        ? search.filters.map((filter) => (filter as FilterDescriptor).field as string).join(', ')
        : 'none';

    return (
        <div>
            <p>
                Search text: <strong>{searchText || '(empty)'}</strong>
                <br />
                Searched fields: {searchedFields}
            </p>
            <Grid
                data={products}
                dataItemKey="ProductID"
                autoProcessData={true}
                searchFields={SEARCH_FIELDS}
                search={search}
                onSearchChange={handleSearchChange}
                style={{ height: '400px' }}
            >
                <GridToolbar>
                    <GridSearchBox
                        style={{ width: 250 }}
                        placeholder="Search products..."
                        aria-label="Search products"
                        onChange={handleSearchBoxChange}
                    />
                </GridToolbar>
                <Column field="ProductID" title="ID" width="80px" />
                <Column field="ProductName" title="Product Name" />
                <Column field="QuantityPerUnit" title="Quantity Per Unit" />
                <Column field="UnitPrice" title="Unit Price" format="{0:c}" />
            </Grid>
        </div>
    );
};

export default App;
