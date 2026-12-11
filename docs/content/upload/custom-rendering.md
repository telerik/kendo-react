---
title: Custom Rendering
description: 'Enable the rendering customization of the KendoReact Upload in React projects.'
components: ["upload"]
slug: rendering_upload
position: 9
---

# Custom Rendering

The Upload enables you to customize the user interface of its file-list items.

To customize the appearance of the files for upload, pass a custom component to the `listItemUI` property. The component will receive the [`UploadListItemProps`]({% slug api_upload_uploadlistitemprops %}) properties.

The following example demonstrates how to customize the rendering of the files.

{% meta height:280 %}
{% embed_file customize_rendering/func/app.tsx preview %}
{% embed_file customize_rendering/func/main.tsx %}
{% endmeta %}

## Hiding the Upload Progress

By default, each file in the list displays a progress bar and a percentage while the file is uploading. To hide the progress indicators and keep the file names, statuses, and actions, render the file-list items through a custom [`listItemUI`](slug:api_upload_uploadprops#listitemui) component.

The following example displays the upload status as text in place of a progress bar.

{% meta height:280 %}
{% embed_file hide-progress/func/app.tsx preview %}
{% embed_file hide-progress/func/main.tsx %}
{% endmeta %}

To hide the progress while keeping the file information and actions:

1. Read the [file name](slug:api_upload_uploadfileinfo#name), [`status`](slug:api_upload_uploadfileinfo#status), and [`validationErrors`](slug:api_upload_uploadfileinfo#validationerrors) from the [`UploadFileInfo`](slug:api_upload_uploadfileinfo) objects in the [`files`](slug:api_upload_uploadlistitemprops#files) property, and render status text based on the [`UploadFileStatus`](slug:api_upload_uploadfilestatus) instead of the progress bar.

    ```jsx
    const fileItems = files.map((file) => (
        <div key={file.uid}>
            <span>{file.name}</span>
            <span aria-live="polite">{getStatusText(file)}</span>
        </div>
    ));
    ```

1. Render a cancel button for files with the `Uploading` status and call [`onCancel`](slug:api_upload_uploadlistitemprops#oncancel) with the file identifier.

    ```jsx
    const cancelButton = file.status === UploadFileStatus.Uploading ? (
        <Button type="button" disabled={disabled} onClick={() => onCancel(uid)}>
            Cancel {file.name}
        </Button>
    ) : null;
    ```

1. Render a remove button for the other files and call [`onRemove`](slug:api_upload_uploadlistitemprops#onremove) with the file identifier.

    ```jsx
    const removeButton = file.status !== UploadFileStatus.Uploading ? (
        <Button type="button" disabled={disabled || file.status === UploadFileStatus.Removing} onClick={() => onRemove(uid)}>
            Remove {file.name}
        </Button>
    ) : null;
    ```

1. Render a retry button for files with the `UploadFailed` status and call [`onRetry`](slug:api_upload_uploadlistitemprops#onretry) with the file identifier.

    ```jsx
    const retryButton = file.status === UploadFileStatus.UploadFailed ? (
        <Button type="button" disabled={disabled} onClick={() => onRetry(uid)}>
            Retry {file.name}
        </Button>
    ) : null;
    ```

1. Use the `batchUid` of the file as the identifier when it is available and [`uid`](slug:api_upload_uploadfileinfo#uid) otherwise. In batch mode, files selected together share the same `batchUid` and are rendered in one list item. The actions apply to the whole batch.

    ```jsx
    const uid = file.batchUid || file.uid;
    ```

1. Pass the [`disabled`](slug:api_upload_uploadlistitemprops#disabled) value of the item properties to the action buttons.

    ```jsx
    <Button type="button" disabled={disabled || file.status === UploadFileStatus.Removing} onClick={() => onRemove(uid)}>
        Remove {file.name}
    </Button>
    ```

> To hide the whole file list, including the file names and actions, set the [`showFileList`](slug:api_upload_uploadprops#showfilelist) property of the Upload to `false`.

## Suggested Links

-   [API Reference of the Upload]({% slug api_upload %})
- [Keyboard Navigation of the Upload](slug:keyboard_navigation_upload)
