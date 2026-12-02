---
title: Getting Started
description: 'Get started with the React Map package by KendoReact and learn more about how to use the Map components in React projects.'
components: ['map']
slug: getstarted_map
position: 1
---

# Getting Started with the KendoReact Map

This guide provides information about using the KendoReact Map&mdash;you will learn how to install the package, add a Map component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="map/get-started/func/" height="780"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Map journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Map package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-map) and can be installed using the npm package manager.

To install the Map package along with its [dependencies](#kendoreact-map-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-map @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Map package, import the desired components in the React App. In this guide, you will add a [tile layer]({% slug tile_layers_map %}) to the Map, and this requires you to import the [`MapLayers`]({% slug api_map_maplayers %}) collection and the [`MapTileLayer`]({% slug api_map_maptilelayer %}) configuration component.

In the App component file of your React project (for example, `src/App.tsx`), add the following code:

```jsx-no-run
import { Map, MapLayers, MapTileLayer, type TileUrlTemplateArgs } from '@progress/kendo-react-map';
```

1. After installing the Map package and importing the components, add the Map tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    // Set up an OpenStreetMap tile map
    const tileUrl = (e: TileUrlTemplateArgs) => `https://tile.openstreetmap.org/${e.zoom}/${e.x}/${e.y}.png`;
    const attribution = '© OpenStreetMap contributors';

    const MapContainer = () => (
        <Map>
            <MapLayers>
                <MapTileLayer urlTemplate={tileUrl} attribution={attribution} />
            </MapLayers>
        </Map>
    );

    export default MapContainer;
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Map component on the page.

## KendoReact Map Dependencies

The Map package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name | Description |
| --- | --- |
| react | Contains the functionality necessary to define React components. |
| react-dom | Contains the React renderer for the web. |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-drawing | Contains the Drawing library, which provides interactive vector graphics. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-popup | Contains positioning logic for the Popup component. |
| @progress/kendo-svg-icons | Contains the KendoReact SVG icons. |

The following dependencies are automatically installed:

| Package Name | Description |
| --- | --- |
| @progress/kendo-charts | Contains the underlying charting and map rendering infrastructure. |
| prop-types | One of the common scripts used by the KendoReact components. |

## Activating Your License Key

**Important**: The KendoReact Map is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Layer Types of the Map]({% slug overview_layers_map %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Map Overview](slug:overview_map)
-   [API Reference of the KendoReact Map](slug:api_map)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
