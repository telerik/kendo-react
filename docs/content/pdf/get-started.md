---
title: Getting Started
description: 'Get an overview of the features the KendoReact PDF Generator delivers and use the component in React projects.'
components: ['pdfprocessing']
slug: getstarted_pdf
position: 1
---

# Getting Started with the KendoReact PDF Generator

This guide provides essential information about using the KendoReact PDF Generator package. You will learn how to install the PDF Generator package, add a PDF Generator component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="pdf/get-started/func/" height="680"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your PDF Generator journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact PDF Generator package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-pdf) and can be installed using the npm package manager.

To install the PDF Generator package along with its [dependencies](#kendoreact-pdf-generator-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-pdf @progress/kendo-theme-meridian
```

Install the Grid and Buttons packages used by this example:

```sh
npm i @progress/kendo-react-grid @progress/kendo-react-buttons
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the PDF Generator component in the React App.

In the `src/App.tsx` file of your React project, import the `PDFExport` and `savePDF` components from the PDF package. The `PDFExport` and `savePDF` provide the export and save functionality.

```jsx-no-run
import * as React from 'react';
import { PDFExport, savePDF } from '@progress/kendo-react-pdf';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';
import { Button } from '@progress/kendo-react-buttons';
```

Define the product data in `src/App.tsx`:

```tsx
const products = [
    { ProductID: 1, ProductName: 'Chai', Category: { CategoryName: 'Beverages' }, UnitPrice: 18, UnitsInStock: 39 },
    { ProductID: 2, ProductName: 'Chang', Category: { CategoryName: 'Beverages' }, UnitPrice: 19, UnitsInStock: 17 }
];
```

1. Inside your App component, create a ref to the component that will later be used for the export.

    ```tsx
    const pdfExportComponent = React.useRef<PDFExport>(null);
    ```

2. Create two functions that will handle the export, the first one will export with a method, and the second one will handle the component export.

    ```tsx
    const exportPDFWithMethod = () => {
        const element = document.querySelector<HTMLElement>('.k-grid') || document.body;
        savePDF(element, {
            paperSize: 'A4'
        });
    };
    const exportPDFWithComponent = () => {
        if (pdfExportComponent.current) {
            pdfExportComponent.current.save();
        }
    };
    ```

3. Wrap the PDFExport component around the component that you wish to export, and connect the export functions to buttons in your App component's return statement.

    ```jsx
    return (
        <>
            <Button onClick={exportPDFWithComponent}>Export to PDF with component</Button>
            <Button onClick={exportPDFWithMethod}>Export to PDF with method</Button>
            <PDFExport ref={pdfExportComponent} paperSize="A4">
                <Grid style={{ maxHeight: '400px' }} data={products}>
                    <Column field="ProductID" title="ID" width="40px" />
                    <Column field="ProductName" title="Name" width="250px" />
                    <Column field="Category.CategoryName" title="CategoryName" />
                    <Column field="UnitPrice" title="Price" width="80px" />
                    <Column field="UnitsInStock" title="In stock" width="80px" />
                </Grid>
            </PDFExport>
        </>
    );
    ```

4. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

5. Navigate to <http://localhost:5173> to see the KendoReact PDF Generator component on the page.

## KendoReact PDF Generator Dependencies

The PDF Generator package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name | Description |
| --- | --- |
| react | Contains the functionality necessary to define React components. |
| react-dom | Contains the React renderer for the web. |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-drawing | Contains the KendoReact Drawing components. |
| @progress/kendo-file-saver | Provides file-saving functionality. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact PDF Generator is a premium component that requires a license key file to be installed in your project:

- **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
- **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

- [Image Resolution]({% slug embeddedimages_pdf %})
- [Hyperlinks]({% slug hyperlinks_pdf %})
- [Hidden Content]({% slug hiddencontent_pdf %})
- [Base64 Strings]({% slug base64_pdf %})
- [Repeated Table Headers]({% slug recurrenttableheaders_pdf %})

## Learning Resources

- [Getting Started with KendoReact](slug:getting_started)
- [React PDF Generator Overview](slug:overview_pdfgenerator)
- [API Reference of the KendoReact PDF Generator](slug:api_pdf)
- [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
- [Video Courses](slug:virtualclass)
- [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
- [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
- [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
- [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
- [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
