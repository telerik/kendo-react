import * as React from 'react';
import { Button, ButtonGroup, FloatingToolbar, ToolbarItem, ToolbarSeparator } from '@progress/kendo-react-buttons';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { Slider } from '@progress/kendo-react-inputs';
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

const fontSizes = ['12', '14', '16', '18', '24'];

const TextEditorTools = () => (
    <>
        <ToolbarItem>
            <DropDownList data={fontSizes} defaultValue="16" className="overflow-size" ariaLabel="Font size" />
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
    const [width, setWidth] = React.useState(355);

    return (
        <div className="overflow-demo">
            <div className="overflow-configurator">
                <span className="overflow-config-label">Toolbar width</span>
                <Slider
                    className="overflow-slider"
                    ariaLabel="Toolbar width"
                    min={135}
                    max={575}
                    step={20}
                    value={width}
                    onChange={(event) => setWidth(Math.round(event.value))}
                />
                <span className="overflow-config-value">{width}px</span>
            </div>
            <FloatingToolbar
                containerAlign={{ horizontal: 'center', vertical: 'top' }}
                margin={{ horizontal: 0, vertical: 200 }}
                width={width}
                overflow="scroll"
                scrollButtonsPosition="split"
                className="overflow-toolbar"
                ariaLabel="Text formatting tools"
            >
                <TextEditorTools />
            </FloatingToolbar>
        </div>
    );
};

export default App;
