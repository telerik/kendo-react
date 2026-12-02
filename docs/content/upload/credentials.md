---
title: Credentials and Additional Data
description: 'Configure credentials, headers, and additional data for KendoReact Upload requests.'
components: ["upload"]
slug: credentials_upload
position: 4
---

# Credentials and Additional Data

During file upload or removal, you can configure whether to send credentials with cross-origin requests, add custom headers, or send additional data.

## Attaching Credentials to Requests

To send credentials with cross-origin upload and remove requests, set the [`withCredentials`]({% slug api_upload_uploadprops %}#toc-withcredentials) option to `true`. By default, cross-origin requests are sent without credentials. Same-origin requests include browser-managed credentials, such as cookies, by default; `withCredentials` does not affect them.

{% meta height:280 %}
{% embed_file credentials/func/app.tsx preview %}
{% embed_file credentials/func/main.tsx %}
{% endmeta %}

## Attaching Additional Data to Requests

You can also send additional data in the form of key/value pairs and modify the request headers.

Depending on when the data will be sent:

-   In the `onBeforeUpload` event handler, update the `additionalData` or `headers` property of the event
-   In the `onBeforeRemove` event handler, update the `additionalData` or `headers` property of the event

{% meta height:280 %}
{% embed_file uploadremove/func/app.tsx preview %}
{% embed_file uploadremove/func/main.tsx %}
{% endmeta %}

## Suggested Links

-   [API Reference of the Upload]({% slug api_upload_uploadprops %})
