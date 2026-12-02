import * as React from 'react';
import { Button, ButtonGroup, FloatingToolbar, FloatingToolbarProps } from '@progress/kendo-react-buttons';
import { boldIcon, italicIcon, underlineIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const sizes: Array<{ label: string; value: NonNullable<FloatingToolbarProps['size']> }> = [
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' }
];

const SizeColumn = (props: { label: string; size: NonNullable<FloatingToolbarProps['size']> }) => {
    const [anchor, setAnchor] = React.useState<HTMLSpanElement | null>(null);

    return (
        <div className="size-column">
            <span ref={setAnchor} className="size-label">
                {props.label}
            </span>
            {anchor && (
                <FloatingToolbar
                    anchor={anchor}
                    position="bottom"
                    margin={{ horizontal: 0, vertical: 8 }}
                    ariaLabel="Text formatting tools"
                    size={props.size}
                >
                    <ButtonGroup>
                        <Button className="k-toolbar-button" svgIcon={boldIcon} title="Bold" togglable={true} />
                        <Button className="k-toolbar-button" svgIcon={italicIcon} title="Italic" togglable={true} />
                        <Button
                            className="k-toolbar-button"
                            svgIcon={underlineIcon}
                            title="Underline"
                            togglable={true}
                        />
                    </ButtonGroup>
                </FloatingToolbar>
            )}
        </div>
    );
};

const App = () => (
    <div className="size-grid">
        {sizes.map(({ label, value }) => (
            <SizeColumn key={value} label={label} size={value} />
        ))}
    </div>
);

export default App;
