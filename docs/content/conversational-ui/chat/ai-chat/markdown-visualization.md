---
title: Markdown Visualization
description: 'Display formatted markdown content directly in Chat messages for technical discussions and knowledge sharing.'
components: ["chat"]
slug: ai_chat_markdown_visualization
position: 2
---

# React Chat Markdown Content Visualization

Display formatted markdown content directly in Chat messages. Users can view tables, code snippets, and other formatted text as part of the conversation flow, making technical discussions more accessible and engaging.

<demo metaUrl="conversational-ui/chat/markdown-visualization/" height="700"></demo>

## Setup

To display markdown content inside the Chat messages interface, follow these steps:

### 1. Install a markdown parsing library

This example uses the [marked](https://www.npmjs.com/package/marked) library to parse markdown and the [DOMPurify](https://www.npmjs.com/package/dompurify) library to sanitize the resulting HTML:

> **Note:** KendoReact is not affiliated with the marked or DOMPurify libraries. You can use any markdown parsing and HTML sanitizing libraries that fit your project requirements.

```bash
npm install marked dompurify
```

### 2. Create a function to parse markdown content

To render markdown content in Chat messages, you need to parse the markdown text into HTML and sanitize it before rendering. Create a function that uses the marked library to convert markdown strings into HTML and DOMPurify to remove unsafe markup:

```tsx
import { setOptions } from 'marked';
import DOMPurify from 'dompurify';

const parseMarkdown = (text: string): string => {
  const parser = setOptions({});
  // Bot or AI text can contain raw HTML, so sanitize it to prevent XSS.
  return DOMPurify.sanitize(parser.parse(text || '') as string);
};
```

### 3. Use the messageTemplate to render markdown content

Define a `MessageTemplate` function to render markdown content in messages. This function checks if the message is from the user or the bot and renders the content accordingly:

```tsx
const MessageTemplate = (props: ChatMessageTemplateProps) => {
  const message = props.item as AppMessage;
  const isUser = message.author?.id === user.id;

  if (isUser) {
    return (
      <div className="k-chat-bubble k-bubble">
        <div className="k-bubble-content">
          <span className="k-chat-bubble-text">{message.text}</span>
        </div>
      </div>
    );
  }

  const htmlContent = parseMarkdown(message.text || '');

  return (
    <div className="k-chat-bubble k-bubble">
      <div className="k-bubble-content">
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </div>
    </div>
  );
};

<Chat
  messages={messages}
  authorId={user.id}
  messageTemplate={MessageTemplate}
/>
```

## Suggested Links

-   [Getting Started with KendoReact Chat](slug:getting_started_chat)
-   [Chat API Reference](slug:api_conversational-ui)
-   [Getting Started with KendoReact (Online Guide)](slug:getting_started)
-   [KendoReact Learning Resources](https://www.telerik.com/kendo-react-ui/resources)
-   [React Conversational UI Product Page](https://www.telerik.com/kendo-react-ui/conversationalui)
