---
title: Track New Content with a Custom Mark in KendoReact Editor
description: Learn how to highlight and track newly typed or pasted content in the KendoReact Editor using a custom ProseMirror mark and plugin.
type: how-to
page_title: How to Track New Content in React Editor - KendoReact Editor
slug: editor-track-new-content
tags: editor, kendo react, track changes, prosemirror, custom mark, plugin, highlight, paste
ticketid: 1711734
res_type: kb
category: knowledge-base
components: ['editor']
---

## Environment

<table>
	<tbody>
		<tr>
			<td>Product Version</td>
			<td>14.2.1</td>
		</tr>
		<tr>
			<td>Product</td>
			<td>Progress® KendoReact Editor</td>
		</tr>
	</tbody>
</table>

## Description

I want to track and visually highlight new content that users type in the KendoReact Editor. For example, when tracking is enabled, all newly entered text should appear in a different color so that it is easy to distinguish from the original content.

## Solution

To track new content in the KendoReact Editor, use a custom [ProseMirror](https://prosemirror.net/) mark and plugin. The following example provides a toggle button that turns tracking on and off. Click **Track New Content**, type or paste text, and then click the button again to stop tracking.

<demo metaUrl="knowledge-base/editor/editor-track-new-content/" height="400"></demo>

> This example highlights inserted content. Tracking deletions and formatting changes and providing accept or reject actions are outside its scope. The highlight is part of the Editor content. The `<span data-tracked="true">` elements remain in the HTML that the Editor produces.

To configure the mark and tracking plugin:

1. **Define a custom `trackedText` mark** in the schema via the [`onMount`](slug:api_editor_editorprops#onMount) event. This mark wraps new content in a `<span>` with a distinct style (for example, blue text).

2. **Create a ProseMirror plugin** that intercepts `handleTextInput`, `handlePaste`, and `handleKeyDown`. When tracking is enabled, the plugin applies the `trackedText` mark to all newly inserted content and preserves the tracking format when pressing Enter to create new lines.

    When tracking is disabled, the plugin removes the `trackedText` mark from new text. Because the mark is `inclusive`, text typed directly after tracked content would otherwise also appear as tracked.

    The `handleTextInput` callback applies or removes the mark as text is typed:

    ```tsx
    const handleTextInput = (view: InstanceType<typeof EditorView>, from: number, to: number, text: string) => {
        const { state } = view;
        const trackedMarkType = state.schema.marks.trackedText;
        if (!trackedMarkType) {
            return false;
        }

        if (!isTrackingEnabled()) {
            const marks = state.storedMarks || state.selection.$from.marks();
            if (!trackedMarkType.isInSet(marks)) {
                return false;
            }
            view.dispatch(state.tr.replaceWith(from, to, state.schema.text(text, trackedMarkType.removeFromSet(marks))));
            return true;
        }

        const trackedMark = trackedMarkType.create();
        const textNode = state.schema.text(text, [trackedMark]);
        const transaction = state.tr.insertText('', from, to)
            .replaceSelectionWith(textNode, false)
            .setStoredMarks([trackedMark]);
        view.dispatch(transaction);
        return true;
    };
    ```

3. **Add a toggle button to the toolbar** that turns the tracking mode on and off. The button uses the [`togglable`](slug:api_buttons_buttonprops#togglable) and [`selected`](slug:api_buttons_buttonprops#selected) props to expose its state to assistive technologies through `aria-pressed`. When the user turns tracking on, the tool stores the `trackedText` mark at the cursor position. When the user turns tracking off, the tool removes the stored mark with `removeStoredMark`.

    The toggle handler updates the tracking state and stores or removes the mark:

    ```jsx
    const click = () => {
        const enabled = !trackingEnabledRef.current;
        trackingEnabledRef.current = enabled;
        setTrackingEnabled(enabled);

        const trackedMarkType = view.state.schema.marks.trackedText;
        if (!trackedMarkType) {
            return;
        }
        const transaction = enabled
            ? view.state.tr.setStoredMarks([trackedMarkType.create()])
            : view.state.tr.removeStoredMark(trackedMarkType);
        view.dispatch(transaction);
        view.focus();
    };

    <Button togglable={true} selected={trackingEnabled} onMouseDown={(event) => event.preventDefault()} onClick={click}>
        Track New Content
    </Button>
    ```

## See Also

-   [KendoReact Editor](slug:overview_editor)
-   [API Reference of the Editor](slug:api_editor_editor)
