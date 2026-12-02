---
title: Getting Started
description: 'Get an overview of the features the KendoReact PDFViewer delivers and use the component in React projects.'
components: ['pdfviewer']
slug: getstarted_pdfviewer
position: 1
---

# Getting Started with the KendoReact PDFViewer

This guide provides essential information about using the KendoReact PDFViewer package. You will learn how to install the PDFViewer package, add a [React PDFViewer](slug:overview_pdfviewer) component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="pdf-viewer/get-started/func/" height="730"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your PDFViewer journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact PDFViewer package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-pdf-viewer) and can be installed using the npm package manager.

To install the PDFViewer package along with its [dependencies](#kendoreact-pdfviewer-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-pdf-viewer @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

> When using the component with Next.js 15 or later, [Turbopack](https://turbo.build/pack) is the default bundler and no additional configuration is needed. If you are using an older version of Next.js with Webpack, you may need to install the [canvas](https://www.npmjs.com/package/canvas) dependency.

## Use the Component

After installing the package, import the PDFViewer component in the React App.

In the `src/App.tsx` file of your React project, import the `PDFViewer` component from the PDFViewer package.

```jsx-no-run
import { PDFViewer } from '@progress/kendo-react-pdf-viewer';
```

1. After installing the PDFViewer package and importing the components, add the PDFViewer tag to the App component file of your React project (for example, `src/App.tsx`).

2. Place a PDF file named `sample.pdf` in your project's `public` folder. Set the `url` prop to that file in order to display initial PDF content in the viewer.

    ```jsx-no-run
    function PDFViewerContainer() {
        return (
          <>
            <PDFViewer url="/sample.pdf"/>
          </>
        );
    }

    export default PDFViewerContainer;
    ```

3. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

4. Navigate to <http://localhost:5173> to see the KendoReact PDFViewer component on the page.

## KendoReact PDFViewer Dependencies

The PDFViewer package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-file-saver       | The File Saver component enables you to save files on the client machine.                                                                                                   |
| @progress/kendo-react-buttons    | Contains the KendoReact Buttons components.                                                                                                                                 |
| @progress/kendo-react-data-tools | Delivers components required to manage and control the data in the application.                                                                                             |
| @progress/kendo-react-dropdowns  | Contains the KendoReact Dropdowns, which allows users to choose from a predefined list of options.                                                                          |
| @progress/kendo-react-indicators | Contains the KendoReact Indicator components.                                                                                                                               |
| @progress/kendo-react-inputs     | Contains the KendoReact Inputs components.                                                                                                                                  |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-upload     | Contains the KendoReact Upload components.                                                                                                                                  |
| @progress/kendo-licensing        | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact PDFViewer is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Globalization]({% slug globalization_pdfviewer %})
-   [Toolbar]({% slug toolbar_pdfviewer %})
-   [Events]({% slug events_pdfviewer %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React PDFViewer Overview](slug:overview_pdfviewer)
-   [API Reference of the KendoReact PDFViewer](slug:api_pdf-viewer)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [PDFViewer API](slug:api_pdf-viewer_pdfviewer)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
