import * as React from 'react';

import './styles.css';

import { Button, ButtonGroup, FloatingToolbar, ToolbarItem, ToolbarSeparator } from '@progress/kendo-react-buttons';
import { ColorPicker } from '@progress/kendo-react-inputs';
import {
    boldIcon,
    foregroundColorIcon,
    italicIcon,
    trashIcon,
    underlineIcon,
    uploadSimpleIcon
} from '@progress/kendo-svg-icons';

const avatarImage = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/buttons/avatar-placeholder-image.png';

interface SelectionRect {
    top: number;
    left: number;
    width: number;
    height: number;
}

const App = () => {
    const [card, setCard] = React.useState<HTMLDivElement | null>(null);
    const [anchor, setAnchor] = React.useState<HTMLSpanElement | null>(null);
    const [selection, setSelection] = React.useState<SelectionRect | null>(null);
    const [highlight, setHighlight] = React.useState<HTMLSpanElement | null>(null);
    const [showInitialSelection, setShowInitialSelection] = React.useState<boolean>(true);
    const [bold, setBold] = React.useState<boolean>(true);
    const [photoToolbarOpen, setPhotoToolbarOpen] = React.useState<boolean>(false);
    const [photoAnchor, setPhotoAnchor] = React.useState<HTMLSpanElement | null>(null);
    const descriptionRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
        const description = descriptionRef.current;

        if (!card || !description) {
            return;
        }

        const handleSelectionChange = () => {
            const currentSelection = document.getSelection();

            if (
                !currentSelection ||
                currentSelection.isCollapsed ||
                !currentSelection.anchorNode ||
                !currentSelection.focusNode ||
                !description.contains(currentSelection.anchorNode) ||
                !description.contains(currentSelection.focusNode)
            ) {
                setSelection(null);
                return;
            }

            const selectionRect = currentSelection.getRangeAt(0).getBoundingClientRect();
            const cardRect = card.getBoundingClientRect();

            setShowInitialSelection(false);
            setPhotoToolbarOpen(false);
            setSelection({
                top: selectionRect.top - cardRect.top - card.clientTop,
                left: selectionRect.left - cardRect.left - card.clientLeft,
                width: selectionRect.width,
                height: selectionRect.height
            });
        };

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as HTMLElement;

            if (target.closest('.k-floating-toolbar, .k-popup')) {
                return;
            }

            setShowInitialSelection(false);
            setSelection(null);

            if (!target.closest('.overview-photo')) {
                setPhotoToolbarOpen(false);
            }
        };

        document.addEventListener('selectionchange', handleSelectionChange);
        document.addEventListener('pointerdown', handlePointerDown);
        window.addEventListener('resize', handleSelectionChange);

        return () => {
            document.removeEventListener('selectionchange', handleSelectionChange);
            document.removeEventListener('pointerdown', handlePointerDown);
            window.removeEventListener('resize', handleSelectionChange);
        };
    }, [card]);

    // Keeps the text selection alive while the tools are clicked.
    const retainSelection = (event: React.MouseEvent) => {
        if ((event.target as HTMLElement).closest('.k-floating-toolbar, .k-popup')) {
            event.preventDefault();
        }
    };

    const togglePhotoToolbar = () => {
        document.getSelection()?.removeAllRanges();
        setShowInitialSelection(false);
        setSelection(null);
        setPhotoToolbarOpen(!photoToolbarOpen);
    };

    const toolbarAnchor = showInitialSelection ? highlight : selection ? anchor : null;

    return (
        <div className="overview-demo">
            <div className="overview-frame">
                <div ref={setCard} className="overview-card" onMouseDown={retainSelection}>
                    <div className="overview-profile">
                        <Button
                            className="overview-photo"
                            fillMode="flat"
                            aria-label="Edit profile photo"
                            aria-expanded={photoToolbarOpen}
                            onClick={togglePhotoToolbar}
                        >
                            <span className="overview-photo-image">
                                <img src={avatarImage} alt="" />
                            </span>
                        </Button>
                        <div className="overview-profile-info">
                            <div className="overview-person">
                                <h2 className="overview-name">Alex Morgan</h2>
                                <p className="overview-role">Software developer</p>
                            </div>
                            <p className="overview-hint">Click your photo to edit it</p>
                        </div>
                    </div>
                    <section className="overview-about" aria-labelledby="overview-about-label">
                        <h3 id="overview-about-label" className="overview-about-label">
                            About me
                        </h3>
                        <div ref={descriptionRef} className="overview-description">
                            <p>
                                I’m a{' '}
                                <span
                                    ref={setHighlight}
                                    className={`overview-highlight${
                                        showInitialSelection ? ' overview-highlight-selected' : ''
                                    }`}
                                >
                                    software developer who turns complex problems into simple, reliable applications
                                </span>
                                . I enjoy writing clean code, building intuitive interfaces, and finding practical
                                solutions that make everyday tasks easier.
                            </p>
                            <p>
                                Outside of coding, you’ll find me exploring new trails, discovering local coffee spots,
                                or tinkering with a side project. I’m always curious about new technologies and happy to
                                connect with people who enjoy building things.
                            </p>
                        </div>
                    </section>
                    <span ref={setPhotoAnchor} className="overview-photo-anchor" />
                    {photoToolbarOpen && photoAnchor && (
                        <FloatingToolbar
                            anchor={photoAnchor}
                            position="bottom"
                            margin={{ horizontal: 0, vertical: 0 }}
                            ariaLabel="Photo tools"
                        >
                            <ToolbarItem>
                                <Button fillMode="flat" svgIcon={uploadSimpleIcon} title="Replace photo" />
                            </ToolbarItem>
                            <ToolbarSeparator />
                            <ToolbarItem>
                                <Button fillMode="flat" svgIcon={trashIcon} title="Remove photo" />
                            </ToolbarItem>
                        </FloatingToolbar>
                    )}
                    {selection && (
                        // A new anchor element makes the toolbar reposition when the selection changes.
                        <span
                            key={`${selection.top}-${selection.left}-${selection.width}-${selection.height}`}
                            ref={setAnchor}
                            className="overview-anchor"
                            style={{
                                top: selection.top,
                                left: selection.left,
                                width: selection.width,
                                height: selection.height
                            }}
                        />
                    )}
                    {toolbarAnchor && (
                        <FloatingToolbar
                            anchor={toolbarAnchor}
                            position="bottom"
                            margin={{ horizontal: 0, vertical: 8 }}
                            className="overview-toolbar"
                            ariaLabel="Text formatting tools"
                        >
                            <ToolbarItem>
                                <ColorPicker
                                    view="palette"
                                    fillMode="outline"
                                    svgIcon={foregroundColorIcon}
                                    defaultValue="#3b1751"
                                    ariaLabel="Text color"
                                    showButtons={false}
                                />
                            </ToolbarItem>
                            <ToolbarSeparator />
                            <ToolbarItem>
                                <ButtonGroup>
                                    <Button
                                        fillMode="flat"
                                        svgIcon={boldIcon}
                                        title="Bold"
                                        togglable={true}
                                        selected={bold}
                                        onClick={() => setBold(!bold)}
                                    />
                                    <Button fillMode="flat" svgIcon={italicIcon} title="Italic" togglable={true} />
                                    <Button
                                        fillMode="flat"
                                        svgIcon={underlineIcon}
                                        title="Underline"
                                        togglable={true}
                                    />
                                </ButtonGroup>
                            </ToolbarItem>
                        </FloatingToolbar>
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;
