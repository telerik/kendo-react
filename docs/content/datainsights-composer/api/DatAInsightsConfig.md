---
title: DatAInsightsConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the DatAInsightsConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_datainsightsconfig
---

# DatAInsightsConfig
Base visualization configuration produced by the AI. Discriminate on `componentType`
to narrow to `GridDatAInsightsConfig`, `ChartDatAInsightsConfig`, or `GaugeDatAInsightsConfig`.
This type is JSON-polymorphic on the `componentType` discriminator.

`type` DatAInsightsConfig = [GridDatAInsightsConfig]({% slug api_datainsights-composer_griddatainsightsconfig %}) | [ChartDatAInsightsConfig]({% slug api_datainsights-composer_chartdatainsightsconfig %}) | [GaugeDatAInsightsConfig]({% slug api_datainsights-composer_gaugedatainsightsconfig %});
