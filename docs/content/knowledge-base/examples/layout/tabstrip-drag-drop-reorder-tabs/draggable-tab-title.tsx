import * as React from 'react';
import { useDraggable, useDroppable, SvgIcon, type NormalizedDragEvent } from '@progress/kendo-react-common';
import { reorderIcon } from '@progress/kendo-svg-icons';

export type DropPosition = 'before' | 'after';

export interface DragState {
    fromIndex: number | null;
    didDrag: boolean;
}

export interface DraggableTabTitleProps {
    title: string;
    index: number;
    dragState: React.RefObject<DragState>;
    onReorder: (fromIndex: number, toIndex: number, position: DropPosition) => void;
}

export const DraggableTabTitle = (props: Readonly<DraggableTabTitleProps>) => {
    const { title, index, dragState, onReorder } = props;
    const element = React.useRef<HTMLSpanElement>(null);
    const hint = React.useRef<HTMLSpanElement>(null);

    const [isDragging, setIsDragging] = React.useState<boolean>(false);
    const [dropDirection, setDropDirection] = React.useState<DropPosition | null>(null);
    const indexRef = React.useRef<number>(index);
    indexRef.current = index;

    const handleDragStart = (event: NormalizedDragEvent) => {
        dragState.current.fromIndex = indexRef.current;
        dragState.current.didDrag = true;
        setIsDragging(true);
        event.originalEvent.stopPropagation?.();
    };

    const handleDrag = (event: NormalizedDragEvent) => {
        if (hint.current) {
            hint.current.style.left = `${event.clientX}px`;
            hint.current.style.top = `${event.clientY}px`;
        }
        event.originalEvent.stopPropagation?.();
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        setDropDirection(null);
        dragState.current.fromIndex = null;
    };

    const handleDragOver = (event: NormalizedDragEvent) => {
        if (!element.current || dragState.current.fromIndex === null) {
            return;
        }
        const rect = element.current.getBoundingClientRect();
        setDropDirection(event.clientX >= rect.left + rect.width / 2 ? 'after' : 'before');
    };

    const handleDragLeave = () => {
        setDropDirection(null);
    };

    const handleDrop = () => {
        const fromIndex = dragState.current.fromIndex;
        if (fromIndex !== null && fromIndex !== indexRef.current && dropDirection) {
            onReorder(fromIndex, indexRef.current, dropDirection);
        }
        setDropDirection(null);
    };

    useDraggable(
        element,
        {
            onDragStart: handleDragStart,
            onDrag: handleDrag,
            onDragEnd: handleDragEnd
        },
        { hint }
    );

    useDroppable(element, {
        onDragEnter: handleDragOver,
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop
    });

    const classes = ['tab-title-wrapper'];
    if (isDragging) {
        classes.push('dragging');
    }
    if (dropDirection) {
        classes.push(`drop-${dropDirection}`);
    }

    return (
        <span ref={element} className={classes.join(' ')}>
            <span ref={hint} className="tab-drag-hint" aria-hidden="true" />
            <SvgIcon className="reorder-icon" icon={reorderIcon} />
            <span>{title}</span>
        </span>
    );
};
