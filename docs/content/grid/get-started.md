---
title: Getting Started
description: 'Get started with the KendoReact Grid with 100+ ready-to-use features covering everything from paging, sorting, filtering and data editing to grouping.'
components: ['grid']
slug: getstarted_grid
subject: Grid
position: 1
tier: free
---

# Getting Started with the KendoReact Grid

This guide provides essential information about using the KendoReact Grid package&mdash;you will learn how to install the package and add a free KendoReact Grid component to your project. The steps demonstrated in this guide are applicable to all features of the Grid (free and premium).

<CtaPanelOverview title="Use This React @Subject for Free" message="You can use the @TestLink of the @Subject in production—no sign-up or license required. It’s part of KendoReact, an enterprise-grade UI library with 120+ @FreemiumShortLink and premium components. To test-drive premium @Subject functionality, such as inline editing, chart integration and React Server Components mode, @StartTrialLink.">
<span token="TestLink">

[free feature set](slug:getting_started_free_vs_premium#grid)

</span>
</CtaPanelOverview>

After completing this tutorial, you will have a free React [Grid](slug://overview_grid) up and running.

<demo metaUrl="grid/get-started-upd/func/" height="650"></demo>

## Before You Begin

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](slug://getting_started).

> tip You can accelerate your Grid journey with the [KendoReact Agentic UI Generator](slug:agentic_ui_generator_getting_started) and the [Component Assistant prompts](slug:agentic_ui_generator_prompt_library#component-assistant).

## Install the Component

The KendoReact Grid package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-grid) and can be installed using the npm package manager.

To install the Grid package along with its [dependencies](#kendoreact-grid-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-grid @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

> Using the free features of the KendoReact Grid does not require a license, even in production. To work with any of the premium features of the component, you need a [commercial license key or an active trial license key](slug://my_license).

To display data in the Grid, import `Grid` and `GridColumn` in `src/App.tsx`, define an array of data items, and render the Grid with a column for each field:

```tsx
import * as React from 'react';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';

const products = [
    {
        ProductID: 1,
        ProductName: 'Chai',
        Category: { CategoryID: 1, CategoryName: 'Beverages' },
        UnitPrice: 18
    },
    {
        ProductID: 2,
        ProductName: 'Chang',
        Category: { CategoryID: 1, CategoryName: 'Beverages' },
        UnitPrice: 19
    }
];

const App = (): React.JSX.Element => (
    <Grid data={products}>
        <Column field="ProductID" title="ID" />
        <Column field="ProductName" title="Name" />
        <Column field="Category.CategoryName" title="Category" />
        <Column field="UnitPrice" title="Price" />
    </Grid>
);

export default App;
```

In this example, `Column` is an alias for `GridColumn`, and the `data` prop binds the product array to the Grid.

To run your React application, use the development command for your project. For a Vite project, run:

```sh
npm run dev
```

Open the URL printed in the terminal to view the Grid.

## KendoReact Grid Dependencies

The Grid package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing        | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-data-query       | Applies sorting, filtering, grouping, and aggregate data operations.                                                                                                        |
| @progress/kendo-react-animation  | Enables the animations in the KendoReact components.                                                                                                                        |
| @progress/kendo-react-data-tools | Delivers components required to manage and control the data in the application.                                                                                             |
| @progress/kendo-react-dateinputs | Contains the KendoReact Date Inputs components that are used to select the date and time for an appointment.                                                                |
| @progress/kendo-react-dropdowns  | Contains the KendoReact Dropdowns, which allows users to choose from a predefined list of options.                                                                          |
| @progress/kendo-react-inputs     | Contains the KendoReact Inputs, which the input of data, based on a specific and predefined format.                                                                         |
| @progress/kendo-drawing          | Contains the Drawing library, which provides interactive vector graphics.                                                                                                   |
| @progress/kendo-react-buttons    | Contains the KendoReact Buttons library, which provides buttons.                                                                                                            |
| @progress/kendo-react-treeview   | Contains the KendoReact TreeView package that is used in the DropDowns.                                                                                                     |
| @progress/kendo-react-popup      | Contains the KendoReact Popup components.                                                                                                                                   |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                          |

## Next Steps

- [Binding the Grid to local data](slug:localoperations_grid) and [remote data](slug:bindingtoremotedata_grid)
- [Editing Grid data](slug:editing_grid)
- [Filtering](slug:basic-filtering_grid) and [grouping](slug:groupingbasics_grid) Grid data
- [Using detail rows](slug:detailrow_grid)
- [Hiding](slug:hidden_columns), [reordering](slug:reordering_columns_grid), and [resizing](slug:resizing_columns_grid) Grid columns
- [Paging](slug:paging_grid) and [sorting](slug:sorting_grid) Grid data
- [Using virtual scrolling](slug:virtualscrolling_grid)
- [Grid API Reference](slug:api_grid)
- [Grid prompts in the Agentic UI Generator Prompt Library](slug:agentic_ui_generator_prompt_library#component-assistant)

## Activating Your License Key

**Important**: The KendoReact Grid has both free and premium features. Only the premium features require a license key file to be installed in your project:

- **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
- **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the premium features will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page]({% slug my_license %}) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Suggested Links

- [Setting Up Local Data Operations]({% slug localoperations_grid %})
- [Applying Data Operations on the Server]({% slug odataserveroperations_grid %})
- [Editing Grid Data Records]({% slug editing_grid %})
- [Using Locked Columns]({% slug locked_columns_grid %})
- [Exporting to PDF]({% slug overview_pdfexport_grid %})
- [Styling the Grid]({% slug styling_grid %})
- [Integration with ASP.NET Core](slug:uiformvcintegration_dataquery)
- [API Reference of the Grid]({% slug api_grid %})
