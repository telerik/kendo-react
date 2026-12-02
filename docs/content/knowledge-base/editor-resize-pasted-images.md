---
title: Resize Images Pasted or Dropped into the Editor
description: Learn how to combine the image resizing plugin with a paste and drop plugin so that users can resize images that they paste or drop into the KendoReact Editor.
type: how-to
page_title: Resize Pasted and Dropped Images - KendoReact Editor
slug: editor-resize-pasted-images
tags: editor, images, resizing, paste, drop, plugins
res_type: kb
category: knowledge-base
components: ["editor"]
---

## Environment

| Product | Progress® KendoReact Editor |
| --- | --- |
| Product Version | 16.1.0 |

## Description

I enabled the image resizing plugin of the KendoReact Editor, but I cannot paste or drop images and then resize them directly in the Editor. How can I let users resize images that they paste or drop into the content, without opening a dialog?

This KB also answers the following questions:

* Does the image resizing plugin insert images in the Editor?
* How do I handle pasted and dropped images in the KendoReact Editor?
* How do I add the [`imageResizing`](slug:api_editor_editorutils#imageresizing) plugin together with a custom plugin?

## Solution

The two features are independent plugins, and the Editor needs both:

* The [`imageResizing`](slug:api_editor_editorutils#imageresizing) plugin from [`EditorUtils`](slug:api_editor_editorutils) adds resize handles to images that are already in the content.
* By default, the Editor does not provide an option for inserting images from the clipboard or by dropping files. To handle the `paste` and `drop` events, add a plugin that reads the image files and inserts them as `image` nodes. For more information, see [Paste, Drag and Drop, and Upload Images](slug:images_editor).

The following example demonstrates the complete implementation. Paste an image from the clipboard or drop an image file in the Editor, and then click the image to resize it.

<demo metaUrl="knowledge-base/editor/editor-resize-pasted-images/" height="520"></demo>

The implementation consists of two main steps:

1. Create a [ProseMirror](slug:api_editor_prosemirror) plugin that handles the `paste` and `drop` DOM events, converts the image files to Base64 strings, and inserts them as `image` nodes. The following snippet shows the plugin definition. The helper functions that convert and insert the files are included in the demo above.

   ```tsx
   const insertImagePlugin = () =>
       new Plugin({
           key: new PluginKey('insert-image-plugin'),
           props: {
               handleDOMEvents: {
                   paste: (view, event) => handleImages(view, event),
                   drop: (view, event) => handleImages(view, event)
               }
           }
       });
   ```

2. In the [`onMount`](slug:api_editor_editorprops#onmount) event, which receives an [`EditorMountEvent`](slug:api_editor_editormountevent), create a new `EditorState` that includes both [`imageResizing()`](slug:api_editor_editorutils#imageresizing) and the insert-image plugin, and return a new `EditorView` that uses the new state. The following snippet shows how to register both plugins.

   ```tsx
   const onMount = (event: EditorMountEvent) => {
       const { plugins, doc } = event.viewProps.state;

       return new EditorView(
           { mount: event.dom },
           {
               ...event.viewProps,
               state: EditorState.create({
                   doc,
                   plugins: [imageResizing(), insertImagePlugin(), ...plugins]
               })
           }
       );
   };
   ```

## See Also

* [Editor Resizing](slug:resizing_editor)
* [Paste, Drag and Drop, and Upload Images](slug:images_editor)
* [EditorUtils API Reference](slug:api_editor_editorutils)
