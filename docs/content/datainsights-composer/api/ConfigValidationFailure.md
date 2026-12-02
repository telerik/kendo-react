---
title: ConfigValidationFailure
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the ConfigValidationFailure."
api_reference: true
type: inner_api
slug: api_datainsights-composer_configvalidationfailure
---

# ConfigValidationFailure
Why a `DatAInsightsConfig` was rejected before rendering.

`type` ConfigValidationFailure = { fieldNames: string[]; reason: "unknownFields"; } | { chartType?: [ChartType]({% slug api_datainsights-composer_charttype %}); componentType: [DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %}); gaugeType?: [GaugeType]({% slug api_datainsights-composer_gaugetype %}); reason: "disallowedType"; } | { from: [DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %}); reason: "componentTypeChanged"; to: [DatAInsightsComponentType]({% slug api_datainsights-composer_datainsightscomponenttype %}); } | { detail: string; reason: "invalidStructure"; } | { count: number; field: string; limit: number; reason: "tooManyCategories"; };
