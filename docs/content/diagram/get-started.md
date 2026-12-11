---
title: Getting Started
description: 'Get started with the KendoReact Diagram package and learn how to use the component in your React projects.'
slug: getstarted_diagram
position: 5
components: ['diagram']
---

# Getting Started with the KendoReact Diagram

This guide provides essential information about using the KendoReact Diagram package&mdash;you will learn how to install the package, add a Diagram to your project, style the component, and activate your license.

<CtaPanelOverview></CtaPanelOverview>

After completing this guide, you will have a React Diagram with shapes, connections, and a layout up and running.

<demo metaUrl="diagram/get-started/" height="600"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Diagram journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Diagram package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-diagram) and can be installed using the npm package manager.

To install the Diagram package along with its [dependencies](#kendoreact-diagram-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-diagram @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Diagram package, import the component and the required types in your App component file (for example, `src/App.tsx`).

```tsx
import { Diagram, type ShapeOptions, type ConnectionOptions } from '@progress/kendo-react-diagram';
```

1. Add the `Diagram` component to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    return <Diagram shapes={shapes} connections={connections} layout={{ type: 'tree' }} style={{ height: 500 }} />;
    ```

1. Define the shapes to display in the diagram.

    ```tsx
    const shapes: ShapeOptions[] = [
        { id: 'shape1', content: { text: 'Start' } },
        { id: 'shape2', content: { text: 'Process' } },
        { id: 'shape3', content: { text: 'End' } }
    ];
    ```

1. Define the connections between the shapes.

    ```tsx
    const connections: ConnectionOptions[] = [
        { from: 'shape1', to: 'shape2' },
        { from: 'shape2', to: 'shape3' }
    ];
    ```

1. Run the application from the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Diagram component on the page.

## KendoReact Diagram Dependencies

The Diagram package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                   | Description                                                                                                |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                 | Contains the functionality necessary to define React components                                            |
| react-dom                      | Contains the React renderer for the web                                                                    |
| @progress/kendo-licensing      | Contains the internal infrastructure related to licensing                                                  |
| @progress/kendo-react-buttons | Contains the KendoReact Buttons components.                                                                |
| @progress/kendo-react-common   | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components |
| @progress/kendo-react-editor  | Contains the KendoReact Editor component.                                                                  |
| @progress/kendo-react-inputs  | Contains the KendoReact Inputs components.                                                                 |
| @progress/kendo-react-intl    | Contains the KendoReact Internationalization package.                                                      |
| @progress/kendo-react-popup   | Contains the KendoReact Popup component.                                                                   |
| @progress/kendo-svg-icons    | Contains the KendoReact SVG icons.                                                                         |

The package installs `@progress/kendo-diagram-common`, which contains the shared Diagram logic, as a dependency.

## Activating Your License Key

**Important**: The KendoReact Diagram is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Diagram Shapes](slug:shapes_diagram)
-   [Diagram Connections](slug:connections_diagram)
-   [Diagram Editor](slug:diagram_editor)
-   [Diagram Layouts](slug:layouts_diagram)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [Diagram Overview](slug:overview_diagram)
-   [API Reference of the KendoReact Diagram](slug:api_diagram)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Styling Overview](slug:themesandstyles)
-   [Theme Builder](slug:themebuilder)
