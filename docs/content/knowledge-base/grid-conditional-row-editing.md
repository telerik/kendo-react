---
title: Conditionally Disable Editing for Specific Grid Rows
description: Learn how to prevent specific rows in the KendoReact Grid from entering edit mode based on the underlying data.
type: how-to
page_title: Conditionally Disable Editing for Specific Rows - KendoReact Grid
slug: grid-conditional-row-editing
tags: grid, editing, conditional-editing, read-only, edit-descriptor
res_type: kb
category: knowledge-base
components: ["grid"]
---

## Environment

| Product | Progress® KendoReact Grid |
| --- | --- |
| Product Version | 16.1.0 |

## Description

How can I make only some rows of the KendoReact Grid editable, based on a value in the data item? For example, rows that are marked as discontinued must stay read-only.

This KB also answers the following questions:

* Can the `editable` property of a Grid column accept a function?
* How do I prevent a Grid row from entering edit mode?
* How do I make specific Grid rows read-only conditionally?

## Solution

The [`editable`](slug:api_grid_gridcolumnprops#editable) property of the Grid column is a boolean, so it applies to the whole column and cannot be evaluated per row. To restrict editing for specific rows, control the Grid edit state and filter the rows that are allowed to enter edit mode.

The following example demonstrates the complete implementation. Click a cell in a row of a discontinued product to confirm that it does not enter edit mode.

<demo metaUrl="knowledge-base/grid/grid-conditional-row-editing/" height="420"></demo>

The solution consists of two steps:

1. Set the [`edit`](slug:api_grid_gridprops#edit) property to a state that you manage, and set the [`dataItemKey`](slug:api_grid_gridprops#dataitemkey) property so that the Grid can match the edit descriptor to the data items. The following snippet shows the state and the Grid props.

   ```tsx
   const [edit, setEdit] = React.useState<EditDescriptor>({});

   <Grid
       dataItemKey="ProductID"
       edit={edit}
       editable={{ mode: 'incell' }}
       onEditChange={handleEditChange}
   />
   ```

2. Handle the [`onEditChange`](slug:api_grid_gridprops#oneditchange) event. The `event.edit` value is an [`EditDescriptor`](slug:api_data-tools_editdescriptor) whose keys are the data item IDs. Remove the IDs of the items that must stay read-only, and save the result in the state. The following snippet filters the discontinued products out of the edit descriptor.

   ```tsx
   const handleEditChange = (event: GridEditChangeEvent) => {
       const editableIds = new Set(data.filter((item) => !item.Discontinued).map((item) => String(item.ProductID)));
       const allowedEdit = Object.fromEntries(Object.entries(event.edit).filter(([id]) => editableIds.has(id)));

       setEdit(allowedEdit);
   };
   ```

## See Also

* [Grid Editing Overview](slug:editing_grid)
* [In-Cell Editing in the Grid](slug:incellediting_grid)
* [Conditional Editing of Scheduler Events](slug:scheduler-conditional-editing)
