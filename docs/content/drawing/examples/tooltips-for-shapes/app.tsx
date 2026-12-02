import * as React from 'react';
import { Surface, SurfaceEvent } from '@progress/kendo-drawing';
import { Popup } from '@progress/kendo-react-popup';
import {
    SURFACE_HEIGHT,
    SURFACE_WIDTH,
    VENUE_SECTIONS,
    VenueSection,
    SectionColors,
    SectionStatus,
    Zone,
    drawScene,
    sectionStatus
} from './draw-scene';

import './styles.css';

const STATUS_LABELS: Record<SectionStatus, string> = {
    available: 'Available',
    limited: 'Limited',
    'sold-out': 'Sold out'
};

// Reads the success/warning/base theme colors so the map matches the active Kendo swatch.
function readStatusColors(): SectionColors {
    const styles = getComputedStyle(document.documentElement);
    return {
        available: styles.getPropertyValue('--kendo-color-success').trim(),
        limited: styles.getPropertyValue('--kendo-color-warning').trim(),
        soldOut: styles.getPropertyValue('--kendo-color-base-subtle').trim(),
        onAvailable: styles.getPropertyValue('--kendo-color-on-success').trim(),
        onLimited: styles.getPropertyValue('--kendo-color-on-warning').trim()
    };
}

function statusLabelFor(section: VenueSection): string {
    return STATUS_LABELS[sectionStatus(section)];
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
});

const App = () => {
    const surfaceRef = React.useRef<HTMLDivElement | null>(null);
    const zonesRef = React.useRef<Zone[]>([]);
    const [hoveredSection, setHoveredSection] = React.useState<VenueSection | null>(null);
    const [offset, setOffset] = React.useState<{ left: number; top: number } | undefined>(undefined);

    const popupAlign = { horizontal: 'center', vertical: 'bottom' } as const;
    const hoveredStatus = hoveredSection ? sectionStatus(hoveredSection) : null;

    React.useEffect(() => {
        const element = surfaceRef.current as HTMLDivElement;

        // Create a drawing surface
        const surface = Surface.create(element);
        zonesRef.current = drawScene(surface, readStatusColors());

        // Bind to the mouseenter event
        surface.bind('mouseenter', (args: SurfaceEvent) => {
            const zone = zonesRef.current.find((item) => item.path === args.element || item.label === args.element);
            if (!zone) {
                return;
            }

            const bbox = zone.path.bbox();

            // Obtain the element offset in order to calculate the absolute position on the page
            const elementOffset = element.getBoundingClientRect();

            setHoveredSection(zone.section);

            // Set the Popup offset based on the position of the shape and the element offset
            // getBoundingClientRect() is viewport-relative, so add the scroll offset for correct document-relative positioning
            setOffset({
                left: bbox.center().x + elementOffset.left + window.scrollX,
                top: bbox.origin.y + elementOffset.top + window.scrollY
            });
        });

        // Bind to the mouseleave event
        surface.bind('mouseleave', () => {
            setHoveredSection(null);
        });

        return () => {
            surface.destroy();
        };
    }, []);

    return (
        <div className="venue-demo">
            <div className="venue-surface-wrapper">
                <div
                    ref={surfaceRef}
                    role="img"
                    aria-label="Interactive venue seating map. Hover over a section to see its price and availability."
                    style={{ width: SURFACE_WIDTH, height: SURFACE_HEIGHT }}
                />
                {hoveredSection && (
                    <Popup show offset={offset} popupAlign={popupAlign}>
                        <div className="tooltip-card" role="tooltip">
                            <div className="tooltip-header">
                                <span className="tooltip-title">{hoveredSection.label}</span>
                                <span className={`tooltip-status status-${hoveredStatus}`}>
                                    {STATUS_LABELS[hoveredStatus as SectionStatus]}
                                </span>
                            </div>
                            <div className="tooltip-price">
                                {currencyFormatter.format(hoveredSection.price)} per seat
                            </div>
                            <div className="tooltip-availability">
                                {hoveredSection.capacity - hoveredSection.sold} of {hoveredSection.capacity} seats left
                            </div>
                        </div>
                    </Popup>
                )}
            </div>
            <ul className="venue-legend">
                <li>
                    <span className="legend-dot status-available" />
                    Available
                </li>
                <li>
                    <span className="legend-dot status-limited" />
                    Limited
                </li>
                <li>
                    <span className="legend-dot status-sold-out" />
                    Sold out
                </li>
            </ul>
            {/* The seating chart is a drawing surface with no DOM structure, so this list gives keyboard and screen-reader users the same section data conveyed visually on hover. */}
            <ul className="k-sr-only">
                {VENUE_SECTIONS.map((section) => (
                    <li key={section.id}>
                        {section.label}: {currencyFormatter.format(section.price)} per seat, {statusLabelFor(section)},{' '}
                        {section.capacity - section.sold} of {section.capacity} seats left
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default App;
