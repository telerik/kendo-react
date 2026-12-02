import * as React from 'react';
import { Button, ButtonGroup, FloatingToolbar, ToolbarItem, ToolbarSeparator } from '@progress/kendo-react-buttons';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import {
    alignCenterIcon,
    alignLeftIcon,
    alignRightIcon,
    boldIcon,
    foregroundColorIcon,
    italicIcon,
    underlineIcon
} from '@progress/kendo-svg-icons';

import './styles.css';

interface SelectionRect {
    top: number;
    left: number;
    width: number;
    height: number;
}

const fontSizes = ['12', '14', '16', '18', '24'];

const TextEditorTools = () => (
    <>
        <ToolbarItem>
            <DropDownList data={fontSizes} defaultValue="16" className="visibility-size" ariaLabel="Font size" />
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem>
            <Button fillMode="flat" svgIcon={foregroundColorIcon} title="Font color" />
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem>
            <ButtonGroup>
                <Button fillMode="flat" svgIcon={boldIcon} title="Bold" togglable={true} />
                <Button fillMode="flat" svgIcon={italicIcon} title="Italic" togglable={true} />
                <Button fillMode="flat" svgIcon={underlineIcon} title="Underline" togglable={true} />
            </ButtonGroup>
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem>
            <ButtonGroup>
                <Button fillMode="flat" svgIcon={alignLeftIcon} title="Align left" togglable={true} selected={true} />
                <Button fillMode="flat" svgIcon={alignCenterIcon} title="Align center" togglable={true} />
                <Button fillMode="flat" svgIcon={alignRightIcon} title="Align right" togglable={true} />
            </ButtonGroup>
        </ToolbarItem>
    </>
);

const App = () => {
    const [stage, setStage] = React.useState<HTMLDivElement | null>(null);
    const [anchor, setAnchor] = React.useState<HTMLSpanElement | null>(null);
    const [selection, setSelection] = React.useState<SelectionRect | null>(null);
    const contentRef = React.useRef<HTMLParagraphElement | null>(null);

    React.useEffect(() => {
        if (!stage) {
            return;
        }

        const handleSelectionChange = () => {
            const currentSelection = document.getSelection();
            const content = contentRef.current;

            if (
                !content ||
                !currentSelection ||
                currentSelection.isCollapsed ||
                !currentSelection.anchorNode ||
                !content.contains(currentSelection.anchorNode)
            ) {
                setSelection(null);
                return;
            }

            const selectionRect = currentSelection.getRangeAt(0).getBoundingClientRect();
            const stageRect = stage.getBoundingClientRect();

            setSelection({
                top: selectionRect.top - stageRect.top,
                left: selectionRect.left - stageRect.left,
                width: selectionRect.width,
                height: selectionRect.height
            });
        };

        document.addEventListener('selectionchange', handleSelectionChange);

        return () => document.removeEventListener('selectionchange', handleSelectionChange);
    }, [stage]);

    // Keeps the text selection alive while the tools are clicked.
    const retainSelection = (event: React.MouseEvent) => {
        if ((event.target as HTMLElement).closest('.k-floating-toolbar')) {
            event.preventDefault();
        }
    };

    return (
        <div className="visibility-demo">
            <div ref={setStage} className="visibility-stage" onMouseDown={retainSelection}>
                <div className="visibility-document">
                    <h3 className="visibility-document-title">Q3 Portfolio Review</h3>
                    <p ref={contentRef} className="visibility-document-text">
                        Net asset value increased by 4.2% over the quarter, driven primarily by strong returns across
                        the energy and logistics holdings, while fixed-income positions stayed flat against the
                        benchmark. The advisory committee recommends keeping the current allocation until the January
                        rebalancing window.
                    </p>
                    <p className="visibility-hint">Select any part of the text to reveal the toolbar.</p>
                </div>
                {selection && (
                    <span
                        ref={setAnchor}
                        className="visibility-anchor"
                        style={{
                            top: selection.top,
                            left: selection.left,
                            width: selection.width,
                            height: selection.height
                        }}
                    />
                )}
                {stage && anchor && selection && (
                    <FloatingToolbar
                        anchor={anchor}
                        position="top"
                        className="visibility-toolbar"
                        ariaLabel="Text formatting tools"
                    >
                        <TextEditorTools />
                    </FloatingToolbar>
                )}
            </div>
        </div>
    );
};

export default App;
