---
title: Getting Started
description: 'Get started with the React Dropdowns package by KendoReact and learn how to use the components in a React project.'
slug: get_started_dropdowns
position: 1
components: ['autocomplete', 'combobox', 'dropdownlist', 'dropdowntree', 'multicolumncombobox', 'multiselect', 'multiselecttree']
---

# Getting Started with the KendoReact Dropdowns

This guide provides essential information about using the KendoReact Dropdowns package&mdash;you will learn how to install the package, add Dropdowns to your project, style the components, and activate your license. The steps demonstrated in this guide are applicable to all KendoReact Dropdowns.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="dropdowns/dropdownlist/basic/func/" height="450"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](slug://getting_started).

> tip You can accelerate your Dropdowns journey with the [KendoReact Agentic UI Generator](slug:agentic_ui_generator_getting_started) and the [Component Assistant prompts](slug:agentic_ui_generator_prompt_library#component-assistant).

## Install the Component

The KendoReact Dropdowns package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-dropdowns) and can be installed using the npm package manager.

To install the Dropdowns package along with its [dependencies](#kendoreact-dropdowns-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-dropdowns @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`).

```tsx
import { DropDownList } from '@progress/kendo-react-dropdowns';
```

This guide shows how to add the [DropDownList]({% slug overview_dropdownlist %}).

1. Get the data for the DropDownList.

    ```tsx
    const sizes = ['X-Small', 'Small', 'Medium', 'Large', 'X-Large', '2X-Large'];
    ```

1. Bind the data to the DropDownList and add the DropDownList's tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    return (
        <div>
            <div>T-shirt size:</div>
            <DropDownList style={{ width: '300px' }} data={sizes} />
        </div>
    );
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact DropDownList component on the page.

## KendoReact Dropdowns Dependencies

The Dropdowns package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                   | Description                                                                                                                                                                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                 | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                      | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-react-buttons  | Contains the KendoReact Buttons library, which provides buttons.                                                                                                            |
| @progress/kendo-react-treeview | Contains the KendoReact TreeView package that is used in the DropDowns.                                                                                                     |
| @progress/kendo-react-intl     | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-licensing      | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-svg-icons      | Contains the KendoReact SVG icons.                                                                                                                                          |

## Activating Your License Key

**Important**: The KendoReact Dropdowns have both free and premium features. Only the premium features require a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the premium features will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [AutoComplete Overview](slug://overview_autocomplete)
-   [DropDownList Overview](slug://overview_dropdownlist)\*
-   [MultiSelect Overview](slug://overview_multiselect)\*
-   [ComboBox Overview](slug://overview_combobox) (premium)
-   [DropDownTree Overview](slug://overview_dropdowntree) (premium)
-   [MultiColumnComboBox Overview](slug://overview_multicolumncombobox) (premium)
-   [MultiSelectTree Overview](slug://overview_multiselecttree) (premium)

\* This is a free component with premium features.

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [KendoReact Dropdowns Overview](slug:overview_dropdowns)
-   [KendoReact Dropdowns API Reference](slug:api_dropdowns)
-   [Virtual Classroom (Introductory Course Available to Trial and Commercial License Holders)](https://learn.telerik.com/learn/course/external/view/elearning/14/kendoreact)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
