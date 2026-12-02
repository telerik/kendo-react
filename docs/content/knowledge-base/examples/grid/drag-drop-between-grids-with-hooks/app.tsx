import * as React from 'react';
import { Grid, GridColumn as Column, GridCustomRowProps } from '@progress/kendo-react-grid';
import { DragAndDrop, useDraggable, useDroppable, NormalizedDragEvent } from '@progress/kendo-react-common';

interface Product {
    id: number;
    name: string;
}

// Isolated DnD context for these two grids so the drag state does not
// interfere with any other Drag&Drop functionality on the page.
const GridDragDropContext = React.createContext({});

// Tells each DraggableRow which grid it lives in — read via context, not props.
const GridIdContext = React.createContext<'first' | 'second'>('first');

// ---- Shared drag state (refs so callbacks never go stale) ------------------

interface TransferContextValue {
    hintRef: React.RefObject<HTMLDivElement | null>;
    activeSourceRef: React.RefObject<'first' | 'second' | null>;
    activeItemRef: React.RefObject<Product | null>;
    setActive: (item: Product, source: 'first' | 'second') => void;
    clearActive: () => void;
    moveItem: (target: 'first' | 'second') => void;
}

const TransferContext = React.createContext<TransferContextValue>({
    hintRef: { current: null },
    activeSourceRef: { current: null },
    activeItemRef: { current: null },
    setActive: () => {},
    clearActive: () => {},
    moveItem: () => {}
});

// ---- Module-level DraggableRow (stable component type) ---------------------

const DraggableRow = React.forwardRef<HTMLTableRowElement, GridCustomRowProps>((props, _ref) => {
    const { dataItem, trProps, children } = props;
    const gridId = React.useContext(GridIdContext);

    const elementRef = React.useRef<HTMLTableRowElement>(null);
    const [isOver, setIsOver] = React.useState(false);

    const { hintRef, activeSourceRef, setActive, clearActive, moveItem } = React.useContext(TransferContext);

    const handleDragStart = React.useCallback(() => {
        const item = dataItem as Product;
        setActive(item, gridId);
        if (hintRef.current) {
            hintRef.current.textContent = item.name ?? 'Dragging…';
            hintRef.current.style.display = 'block';
        }
    }, [dataItem, gridId, setActive, hintRef]);

    const handleDrag = React.useCallback(
        (event: NormalizedDragEvent) => {
            if (hintRef.current) {
                hintRef.current.style.left = `${event.clientX + 10}px`;
                hintRef.current.style.top = `${event.clientY - 10}px`;
            }
        },
        [hintRef]
    );

    const handleDragEnd = React.useCallback(() => {
        clearActive();
        if (hintRef.current) {
            hintRef.current.style.display = 'none';
        }
    }, [clearActive, hintRef]);

    const handleDragEnter = React.useCallback(() => {
        if (activeSourceRef.current !== gridId) setIsOver(true);
    }, [activeSourceRef, gridId]);

    const handleDragLeave = React.useCallback(() => setIsOver(false), []);

    const handleDrop = React.useCallback(() => {
        moveItem(gridId);
        setIsOver(false);
    }, [gridId, moveItem]);

    useDraggable(
        elementRef,
        { onDragStart: handleDragStart, onDrag: handleDrag, onDragEnd: handleDragEnd },
        // hint makes the library use the hint's bounding rect for intersection
        // detection — required for cross-grid drops to be detectable
        { context: GridDragDropContext, hint: hintRef }
    );

    useDroppable(
        elementRef,
        { onDragEnter: handleDragEnter, onDragLeave: handleDragLeave, onDrop: handleDrop },
        { context: GridDragDropContext }
    );

    return (
        <tr
            {...trProps}
            ref={elementRef}
            style={{
                ...trProps?.style,
                cursor: 'grab',
                outline: isOver ? '2px solid #0078d4' : undefined,
                backgroundColor: isOver ? 'rgba(0,120,212,0.08)' : undefined
            }}
        >
            {children}
        </tr>
    );
});
DraggableRow.displayName = 'DraggableRow';

// ---- Sample data -----------------------------------------------------------

const FIRST: Product[] = [
    { id: 1, name: 'Chai' },
    { id: 2, name: 'Chang' },
    { id: 3, name: 'Aniseed Syrup' }
];
const SECOND: Product[] = [
    { id: 4, name: "Chef Anton's Cajun" },
    { id: 5, name: "Grandma's Spread" }
];

// ---- Root app --------------------------------------------------------------

const App = () => {
    const [firstData, setFirstData] = React.useState<Product[]>(FIRST);
    const [secondData, setSecondData] = React.useState<Product[]>(SECOND);

    const hintRef = React.useRef<HTMLDivElement>(null);
    const activeItemRef = React.useRef<Product | null>(null);
    const activeSourceRef = React.useRef<'first' | 'second' | null>(null);

    const setActive = React.useCallback((item: Product, source: 'first' | 'second') => {
        activeItemRef.current = item;
        activeSourceRef.current = source;
    }, []);

    const clearActive = React.useCallback(() => {
        activeItemRef.current = null;
        activeSourceRef.current = null;
    }, []);

    const moveItem = React.useCallback(
        (target: 'first' | 'second') => {
            const item = activeItemRef.current;
            const source = activeSourceRef.current;
            if (!item || source === target) return;
            if (source === 'first') {
                setFirstData((prev) => prev.filter((d) => d.id !== item.id));
                setSecondData((prev) => [item, ...prev]);
            } else {
                setSecondData((prev) => prev.filter((d) => d.id !== item.id));
                setFirstData((prev) => [item, ...prev]);
            }
            clearActive();
        },
        [clearActive]
    );

    const transferValue: TransferContextValue = React.useMemo(
        () => ({
            hintRef,
            activeSourceRef,
            activeItemRef,
            setActive,
            clearActive,
            moveItem
        }),
        [setActive, clearActive, moveItem]
    );

    return (
        <TransferContext.Provider value={transferValue}>
            <DragAndDrop context={GridDragDropContext}>
                <h4>Grid 1</h4>
                <GridIdContext.Provider value="first">
                    <Grid style={{ height: 300 }} data={firstData} dataItemKey="id" rows={{ data: DraggableRow }}>
                        <Column field="id" title="ID" width="60px" />
                        <Column field="name" title="Name" />
                    </Grid>
                </GridIdContext.Provider>

                <h4 style={{ marginTop: 16 }}>Grid 2</h4>
                <GridIdContext.Provider value="second">
                    <Grid style={{ height: 300 }} data={secondData} dataItemKey="id" rows={{ data: DraggableRow }}>
                        <Column field="id" title="ID" width="60px" />
                        <Column field="name" title="Name" />
                    </Grid>
                </GridIdContext.Provider>
            </DragAndDrop>

            {/* Drag hint — follows the cursor, positioned in fixed coords so it
                overlaps whichever row is visually under the pointer */}
            <div
                ref={hintRef}
                style={{
                    position: 'fixed',
                    pointerEvents: 'none',
                    display: 'none',
                    zIndex: 9999,
                    padding: '4px 10px',
                    background: '#0078d4',
                    color: '#fff',
                    borderRadius: 4,
                    fontSize: 13,
                    boxShadow: '0 2px 6px rgba(0,0,0,.25)',
                    userSelect: 'none'
                }}
            />
        </TransferContext.Provider>
    );
};

export default App;
