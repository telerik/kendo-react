---
title: Configuring Child Components
description: 'Apply additional configuration to the child components of the KendoReact DateRangePicker, such as the start and end DateInput components.'
components: ['daterangepicker']
slug: child_settings_daterangepicker
position: 13
---

# DateRangePicker Configuring Child Components

By default, the DateRangePicker sets only the [`value`](slug:api_dateinputs_daterangepickerprops#value) and [`show`](slug:api_dateinputs_daterangepickerprops#show) properties for its child components.

To implement additional settings, use the options which the DateRangePicker provides for the following child components:

-   [Date Inputs](#toc-configuring-dateinputs)
-   [Popups](#toc-configuring-the-popup)
-   [MultiViewCalendars](#toc-configuring-the-multiviewcalendar)

## Configuring DateInputs

To enable the passing of additional props to the start and end child Date Inputs, configure the [`startDateInputSettings`](slug:api_dateinputs_daterangepickerprops#startdateinputsettings) and [`endDateInputSettings`](slug:api_dateinputs_daterangepickerprops#enddateinputsettings).

<demo metaUrl="dateinputs/daterangepicker/settings/dateinputs/func/" height="430"></demo>

## Configuring the Popup

To enable the passing of additional props to the Popup child component, configure the [`popupSettings`](slug:api_dateinputs_daterangepickerprops#popupsettings).

<demo metaUrl="dateinputs/daterangepicker/settings/popup/" height="430"></demo>

## Configuring the MultiViewCalendar

To enable the passing of additional props to the MultiViewCalendar child component, configure the [`calendarSettings`](slug:api_dateinputs_daterangepickerprops#calendarsettings).

<demo metaUrl="dateinputs/daterangepicker/settings/calendar/func/" height="430"></demo>

## Suggested Links

-   [API Reference of the DateRangePicker](slug:api_dateinputs_daterangepickerprops)
-   [startDateInputSettings](slug:api_dateinputs_daterangepickerprops#startdateinputsettings)
-   [endDateInputSettings](slug:api_dateinputs_daterangepickerprops#enddateinputsettings)
-   [popupSettings](slug:api_dateinputs_daterangepickerprops#popupsettings)
-   [calendarSettings](slug:api_dateinputs_daterangepickerprops#calendarsettings)
-   [React Date Inputs](slug:overview_dateinputs)
