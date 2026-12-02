---
title: Getting Started
description: 'Get started with the KendoReact Excel Export package by Kendo UI and learn more about how to use the Excel Export component in React projects.'
components: ['excelexport']
slug: getstarted_excelexport
position: 1
---

# Getting Started with the KendoReact Excel Export

This guide provides essential information about using the KendoReact Excel Export package and ExcelExport component&mdash;you will learn how to install the Excel Export package, add a ExcelExport component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="excel/get-started/func/" height="100"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Excel Export journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Excel Export package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-excel-export) and can be installed using the npm package manager.

To install the Excel Export package along with its [dependencies](#kendoreact-excel-export-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-excel-export @progress/kendo-theme-meridian
```

The example also uses the Button component. Install the Buttons package if it is not already in your project:

```sh
npm i @progress/kendo-react-buttons
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

To style the KendoReact components, use the [Meridian theme](https://www.telerik.com/design-system/docs/themes/kendo-themes/meridian/), which is one of the [themes](slug:themesandstyles) for KendoReact.

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the ExcelExport component in the React App.

In the `src/App.tsx` file of your React project, import the `ExcelExport` component from the Excel Export package.

```tsx
import * as React from 'react';
import { ExcelExport, ExcelExportColumn } from '@progress/kendo-react-excel-export';
import { Button } from '@progress/kendo-react-buttons';
```

1. Define the `products` data in the `src/App.tsx` file.

    ```tsx
    const products = [
        { ProductID: 1, ProductName: 'Chai', UnitsOnOrder: 0, UnitsInStock: 39 },
        { ProductID: 2, ProductName: 'Chang', UnitsOnOrder: 40, UnitsInStock: 17 }
    ];
    ```

1. Add the ExcelExport component to the page.

    ```jsx
    <ExcelExport data={products} fileName="Products.xlsx" ref={_exporter}>
        <ExcelExportColumn field="ProductID" title="Product ID" locked={true} width={200} />
        <ExcelExportColumn field="ProductName" title="Product Name" width={350} />
        <ExcelExportColumn field="UnitsOnOrder" title="Units on Order" />
        <ExcelExportColumn field="UnitsInStock" title="Units in Stock" />
    </ExcelExport>
    ```

1. Add a button in the App component that will export the data to Excel.

    ```jsx
    <Button onClick={exportExcel}>Export to Excel</Button>
    ```

1. Handle the button's onClick event and set it to export the data by using the ExcelExport `save` method.

    ```tsx
    const _exporter = React.createRef<ExcelExport>();

    const exportExcel = () => {
        if (_exporter.current) {
            _exporter.current.save();
        }
    };
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact ExcelExport component on the page.

## KendoReact Excel Export Dependencies

The Excel Export package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name | Description |
| ------------ | ----------- |
| react 18.x or 19.x | Contains the functionality necessary to define React components. |
| react-dom | Contains the React renderer for the web. |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-data-query | Contains the data query functions. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact Excel Export is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Configuration of exported columns]({% slug columns_excelexport %})
-   [Customization of exported cells]({% slug cells_excelexport %})
-   [Customization of the workbook]({% slug workbook_excelexport %})
-   [Filtering]({% slug filtering_excelexport %})
-   [Saving files on the server]({% slug filesaving_excelexport %})
-   [Right-to-left support]({% slug rtl_excelexport %})
-   [Add Loading]({% slug loading_excelexport %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Excel Export Overview](slug:overview_excelexport)
-   [API Reference of the KendoReact Excel Export](slug:api_excel-export)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
