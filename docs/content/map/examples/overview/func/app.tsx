import * as React from 'react';

import {
    Map,
    TileUrlTemplateArgs,
    MapLayers,
    MapTileLayer,
    MapMarkerLayer,
    MarkerTooltipContext,
    MapMarkerLayerTooltip
} from '@progress/kendo-react-map';

import { properties, Property } from './data';
import './styles.css';

const center = [37.8, -122.44];

const tileSubdomains = ['a', 'b', 'c'];
const tileUrl = (e: TileUrlTemplateArgs) => `https://${e.subdomain}.tile.openstreetmap.org/${e.zoom}/${e.x}/${e.y}.png`;
const attribution = '&copy; <a href="https://osm.org/copyright">OpenStreetMap contributors</a>';

const baseUrl = import.meta.env.VITE_REACT_DEMOS_BASE_URL || '';
const getPropertyImageUrl = (image: string) => `${baseUrl}assets/map/real-estate/${image}`;
const getAvatarUrl = (avatar: string) => `${baseUrl}assets/diagram/avatars-circular/${avatar}`;

const renderMarkerTooltip = (props: MarkerTooltipContext) => {
    const dataItem = props.dataItem as Property;
    return (
        <div className="marker-tooltip">
            <div className="tooltip-image">
                <img src={getPropertyImageUrl(dataItem.image)} alt={dataItem.title} />
            </div>
            <div className="tooltip-body">
                <span className="tooltip-price">{dataItem.price}</span>
                <span className="tooltip-title">{dataItem.title}</span>
                <div className="tooltip-meta">
                    <span className="tooltip-meta-item">
                        <img src={`${baseUrl}assets/map/real-estate/beds.svg`} alt="" width={14} height={11} />
                        {dataItem.beds} bd
                    </span>
                    <span className="tooltip-meta-sep">·</span>
                    <span className="tooltip-meta-item">
                        <img src={`${baseUrl}assets/map/real-estate/baths.svg`} alt="" width={14} height={14} />
                        {dataItem.baths} ba
                    </span>
                    <span className="tooltip-meta-sep">·</span>
                    <span className="tooltip-meta-item">
                        <img src={`${baseUrl}assets/map/real-estate/sq-ft.svg`} alt="" width={14} height={14} />
                        {dataItem.sqft} SqFt
                    </span>
                </div>
            </div>
        </div>
    );
};

const MapContainer = () => (
    <div className="real-estate-app">
        <Map center={center} zoom={13} zoomable={true} pannable={true} className="overview-map">
            <MapLayers>
                <MapTileLayer urlTemplate={tileUrl} subdomains={tileSubdomains} attribution={attribution} />
                <MapMarkerLayer data={properties} locationField="latlng" titleField="title">
                    <MapMarkerLayerTooltip render={renderMarkerTooltip} />
                </MapMarkerLayer>
            </MapLayers>
        </Map>

        <div className="listings-grid">
            {properties.map((property) => (
                <div className="property-card k-d-flex k-flex-col" key={property.id}>
                    <div className="property-image">
                        <div className="property-badge k-px-3 k-py-2">
                            <span className="k-badge k-badge-md k-badge-solid k-badge-solid-primary k-rounded-md">
                                For Sale
                            </span>
                        </div>
                        <img src={getPropertyImageUrl(property.image)} alt={property.title} />
                    </div>
                    <div className="property-body">
                        <div className="property-info">
                            <span className="k-font-size-lg k-font-weight-bold k-color-on-app-surface k-text-ellipsis k-overflow-hidden k-text-nowrap">
                                {property.title}
                            </span>
                            <span className="k-font-size-sm k-color-subtle k-text-ellipsis k-overflow-hidden k-text-nowrap">
                                {property.address}
                            </span>
                        </div>
                        <div className="k-d-flex k-flex-row k-align-items-center k-text-nowrap property-meta">
                            <div className="k-d-flex k-flex-row k-align-items-center">
                                <img
                                    src={`${baseUrl}assets/map/real-estate/sq-ft.svg`}
                                    alt="Square feet"
                                    width={20}
                                    height={20}
                                />
                                <span className="k-font-size-sm k-color-on-app-surface">{property.sqft} SqFt</span>
                            </div>
                            <div className="k-d-flex k-flex-row k-align-items-center">
                                <img
                                    src={`${baseUrl}assets/map/real-estate/baths.svg`}
                                    alt="Bathrooms"
                                    width={20}
                                    height={20}
                                />
                                <span className="k-font-size-sm k-color-on-app-surface">{property.baths}</span>
                            </div>
                            <div className="k-d-flex k-flex-row k-align-items-center">
                                <img
                                    src={`${baseUrl}assets/map/real-estate/beds.svg`}
                                    alt="Bedrooms"
                                    width={16}
                                    height={12}
                                />
                                <span className="k-font-size-sm k-color-on-app-surface">{property.beds}</span>
                            </div>
                        </div>
                        <div className="k-d-flex k-flex-row k-align-items-center k-justify-content-between k-text-nowrap property-footer">
                            <div className="k-d-flex k-flex-row k-align-items-center">
                                <img
                                    src={getAvatarUrl(property.avatar)}
                                    alt=""
                                    className="seller-avatar"
                                    width={28}
                                    height={28}
                                />
                                <span className="k-font-size-sm k-color-primary">{property.seller}</span>
                            </div>
                            <span className="k-font-weight-bold k-color-on-app-surface">{property.price}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default MapContainer;
