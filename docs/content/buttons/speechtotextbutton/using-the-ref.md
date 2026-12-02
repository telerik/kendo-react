---
title: Programmatic Control
description: 'Use a ref to start, stop, abort, and check whether speech recognition is active in the KendoReact SpeechToTextButton.'
components: ['speechtotextbutton']
slug: using_the_ref_speechtotextbutton
position: 4
---

# SpeechToTextButton Programmatic Control

The KendoReact SpeechToTextButton exposes methods that let you control speech recognition from your application code through the component [`ref`](slug:api_buttons_speechtotextbuttonhandle). These methods allow you to start, stop, abort, and check the status of speech recognition operations from your application code.

To control speech recognition programmatically, create a ref with the `SpeechToTextButtonHandle` type, pass it to the SpeechToTextButton, and call the methods from your own controls.

```tsx
const sttButtonRef = React.useRef<SpeechToTextButtonHandle | null>(null);

<SpeechToTextButton ref={sttButtonRef} />;
<Button onClick={() => sttButtonRef.current?.start()}>Start Recognition</Button>;
```

The following example demonstrates how to create a `ref` for the SpeechToTextButton and use it to invoke the [`start()`](slug:api_buttons_speechtotextbuttonhandle#start), [`stop()`](slug:api_buttons_speechtotextbuttonhandle#stop), [`abort()`](slug:api_buttons_speechtotextbuttonhandle#abort), and [`isActive()`](slug:api_buttons_speechtotextbuttonhandle#isactive) methods.

<demo metaUrl="buttons/speechtotextbutton/using-ref/" height="720"></demo>

## Suggested Links

-   [SpeechToTextButton API Reference](slug:api_buttons_speechtotextbuttonprops)
-   [SpeechToTextButton Events](slug:events_speechtotextbutton)
-   [SpeechToTextButton Integration](slug:integration_speechtotextbutton)
-   [SpeechToTextButton Configuration Options](slug:speech_configs_speechtotextbutton)
