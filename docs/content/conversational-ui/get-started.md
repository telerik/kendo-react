---
title: Getting Started
description: 'Get started with the KendoReact Conversational UI package and learn how to use the Chat component in React projects.'
components: ['aiprompt', 'chat', 'inlineaiprompt']
slug: get_started_convui
position: 10
---

# Getting Started with the KendoReact Conversational UI

This guide provides essential information about using the KendoReact Conversational UI package and Chat component&mdash;you will learn how to install the Conversational UI package, add a Chat component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="conversational-ui/get-started/" height="780"></demo>

## Before You Begin

If you do not have a React project, create one with Vite by running the following command:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Conversational UI journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Conversational UI package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-conversational-ui) and can be installed using the npm package manager.

To install the Conversational UI package along with its [dependencies](#kendoreact-conversational-ui-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-conversational-ui @progress/kendo-theme-meridian
```

To style the Chat, install and import the [Meridian theme](https://www.telerik.com/design-system/docs/themes/kendo-themes/meridian/), which is one of the [themes]({% slug themesandstyles %}) for KendoReact.

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the Chat component in your React app. To enable message sending functionality, also import the Message entity.

In the `src/App.tsx` file of your React project, import the `Chat` component from the Conversational UI package:

```tsx
import * as React from 'react';
import { Chat, type ChatSendMessageEvent, type Message } from '@progress/kendo-react-conversational-ui';
```

1. Add the required Chat entities: a `user`, `bot`, and `initialMessages`.

    ```tsx
    const user = {
        id: 1,
        avatarUrl: 'assets/dropdowns/contacts/RICSU.jpg',
        avatarAltText: 'KendoReact Conversational UI RICSU'
    };

    const bot = { id: 0 };

    const initialMessages: Message[] = [
        {
            id: 1,
            author: bot,
            timestamp: new Date(),
            text: 'Hello, This is the KendoReact Chat component.'
        }
    ];
    ```

2. In the `App` component in `src/App.tsx`, set the component messages and configure the updating of the messages collection in the state.

    ```tsx
    const [messages, setMessages] = React.useState(initialMessages);

    const addNewMessage = (event: ChatSendMessageEvent) => {
        setMessages((currentMessages) => [...currentMessages, event.message]);
    };
    ```

3. Add the component's markup and set the messages, authorId, and message sending handler. Optionally, configure placeholder text and the height of the Chat component.

    ```tsx
    return (
        <div>
            <Chat
                messages={messages}
                authorId={user.id}
                onSendMessage={addNewMessage}
                placeholder={'Type a message...'}
                width={400}
                height={600}
                className="k-m-auto"
            />
        </div>
    );
    ```

4. Run the application from the root folder of your project:

    ```sh
    npm run dev
    ```

5. Navigate to <http://localhost:5173> to see the KendoReact Chat component on the page.

## KendoReact Conversational UI Dependencies

The Conversational UI package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                  | Description                                                                                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                     | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing     | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-animation | Enables the animations in the KendoReact components.                                                                                                                      |
| @progress/kendo-react-buttons | Contains the KendoReact Buttons components.                                                                                                                                 |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components.                                                                                                                  |
| @progress/kendo-react-indicators | Contains the KendoReact Indicators components.                                                                                                                           |
| @progress/kendo-react-inputs | Contains the KendoReact Inputs components.                                                                                                                                   |
| @progress/kendo-react-intl    | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-layout | Contains the KendoReact Layout components.                                                                                                                                   |
| @progress/kendo-react-notification | Contains the KendoReact Notification component.                                                                                                                        |
| @progress/kendo-react-popup | Contains the KendoReact Popup component.                                                                                                                                     |
| @progress/kendo-react-tooltip | Contains the KendoReact Tooltip component.                                                                                                                                 |
| @progress/kendo-react-upload | Contains the KendoReact Upload component.                                                                                                                                    |
| @progress/kendo-svg-icons     | Contains the KendoReact SVG icons.                                                                                                                                          |

## Activating Your License Key

**Important**: The KendoReact Conversational UI has both free and premium features. Only the premium features require a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the premium features will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Chat Overview](slug:overview_chat) (premium)
-   [AIPrompt Overview](slug:overview_aiprompt) (premium)
-   [InlineAIPrompt Overview](slug:overview_inlineaiprompt) (premium)
-   [PromptBox Overview](slug:overview_promptbox) (premium)
-   [LLM Kit Overview](slug:overview_llmkit)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [KendoReact Conversational UI Overview](slug:overview_convui)
-   [API Reference of the KendoReact Conversational UI](slug:api_conversational-ui)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
