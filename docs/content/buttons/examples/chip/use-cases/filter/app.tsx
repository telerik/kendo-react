import * as React from 'react';
import { ChipList, ChipListChangeEvent } from '@progress/kendo-react-buttons';
import { Grid, GridColumn, GridToolbar } from '@progress/kendo-react-grid';

const categories = [
    { text: 'Beverages', value: 'Beverages' },
    { text: 'Condiments', value: 'Condiments' },
    { text: 'Produce', value: 'Produce' },
    { text: 'Meat/Poultry', value: 'Meat/Poultry' },
    { text: 'Seafood', value: 'Seafood' }
];

const products = [
    { ProductID: 1, ProductName: 'Chai', CategoryName: 'Beverages' },
    { ProductID: 2, ProductName: 'Chang', CategoryName: 'Beverages' },
    { ProductID: 3, ProductName: 'Aniseed Syrup', CategoryName: 'Condiments' },
    { ProductID: 4, ProductName: "Chef Anton's Cajun Seasoning", CategoryName: 'Condiments' },
    { ProductID: 5, ProductName: "Chef Anton's Gumbo Mix", CategoryName: 'Condiments' },
    { ProductID: 6, ProductName: "Grandma's Boysenberry Spread", CategoryName: 'Condiments' },
    { ProductID: 7, ProductName: "Uncle Bob's Organic Dried Pears", CategoryName: 'Produce' },
    { ProductID: 8, ProductName: 'Northwoods Cranberry Sauce', CategoryName: 'Condiments' },
    { ProductID: 9, ProductName: 'Mishi Kobe Niku', CategoryName: 'Meat/Poultry' },
    { ProductID: 10, ProductName: 'Ikura', CategoryName: 'Seafood' }
];

const App = () => {
    const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);

    const filteredProducts = selectedCategories.length
        ? products.filter((product) => selectedCategories.includes(product.CategoryName))
        : products;

    const handleChange = (event: ChipListChangeEvent) => {
        setSelectedCategories(event.value);
    };

    return (
        <Grid style={{ height: '300px' }} data={filteredProducts}>
            <GridToolbar>
                <ChipList
                    data={categories}
                    selection="multiple"
                    value={selectedCategories}
                    onChange={handleChange}
                    ariaLabel="Category filter"
                />
            </GridToolbar>
            <GridColumn field="ProductID" title="ID" width="60px" />
            <GridColumn field="ProductName" title="Product Name" width="260px" />
            <GridColumn field="CategoryName" title="Category" />
        </Grid>
    );
};

export default App;
