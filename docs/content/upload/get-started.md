---
title: Getting Started
description: 'Get started with the KendoReact Upload package and learn how to use the Upload component in React projects.'
components: ['upload']
slug: get_started_upload
position: 1
---

# Getting Started with the KendoReact Upload

This guide provides essential information about using the KendoReact Upload package&mdash;you will learn how to install the Upload package, add a Upload component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="upload/get-started/func/" height="150"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Upload journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Upload package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-upload) and can be installed using the npm package manager.

To install the Upload package along with its [dependencies](#kendoreact-upload-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-upload @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the Upload component in the React App.

In the `src/App.tsx` file of your React project, import the `Upload` component from the Upload package.

```jsx-no-run
import { Upload } from "@progress/kendo-react-upload";
```

1. Define the `URLs` that you will use to save and remove files.

    ```jsx
    const saveUrl = 'https://demos.telerik.com/service/v2/odata/upload/save';
    const removeUrl = 'https://demos.telerik.com/service/v2/odata/upload/remove';
    ```

1. Add the component's markup to the `src/App.tsx` file in your project, and add the initial collection of files, if any.

    ```jsx
    return <Upload defaultFiles={[]} withCredentials={false} saveUrl={saveUrl} removeUrl={removeUrl} />;
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Upload component on the page.

## KendoReact Upload Dependencies

The Upload package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name              | Description                                                      |
| ------------------------- | ---------------------------------------------------------------- |
| react 18.0.0\*            | Contains the functionality necessary to define React components. |
| react-dom                 | Contains the React renderer for the web.                         |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing.       |
| @progress/kendo-svg-icons | Contains the KendoReact SVG icons.                               |
| @progress/kendo-react-buttons | Contains the KendoReact Buttons components. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-intl | Contains internationalization utilities for the KendoReact UI components. |
| @progress/kendo-react-progressbars | Contains the KendoReact ProgressBar components. |

## Activating Your License Key

**Important**: The KendoReact Upload is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Disabled Upload]({% slug disabledstate_upload %})
-   [Modes of operation]({% slug controleduncontroled_upload %})
-   [Credentials and additional data]({% slug credentials_upload %})
-   [File processing]({% slug fileprocessing_upload %})
-   [File restrictions]({% slug filerestrictions_upload %})
-   [Dragging and dropping]({% slug drag_and_drop %})
-   [Action Buttons]({% slug actionbuttons_upload %})
-   [Custom rendering]({% slug rendering_upload %})
-   [External Drop Zone]({% slug external_drop_zone %})
-   [Globalization]({% slug globalization_upload %})
-   [Keyboard navigation]({% slug keyboard_navigation_upload %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Upload Overview](slug:overview_upload)
-   [API Reference of the KendoReact Upload](slug:api_upload)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
