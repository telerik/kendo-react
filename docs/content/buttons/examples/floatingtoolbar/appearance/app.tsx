import * as React from 'react';
import {
    Button,
    FloatingToolbar,
    FloatingToolbarProps,
    ToolbarItem,
    ToolbarSeparator
} from '@progress/kendo-react-buttons';
import { Window } from '@progress/kendo-react-dialogs';
import {
    cancelIcon,
    commentIcon,
    microphoneIcon,
    usersIcon,
    videoExternalIcon,
    xIcon
} from '@progress/kendo-svg-icons';
import { useConfigurator, sizeOptions, fillModeOptions } from '@docs-shared/configurator';
import './styles.css';

const avatarImage = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/buttons/avatar-placeholder-image.png';

const DisabledCloseButton = () => (
    <Button
        fillMode="flat"
        size="xs"
        svgIcon={xIcon}
        className="k-window-titlebar-action"
        aria-label="Close"
        disabled={true}
    />
);

const App = () => {
    const [opened, setOpened] = React.useState<boolean>(true);
    const [toolbarAnchor, setToolbarAnchor] = React.useState<HTMLSpanElement | null>(null);
    const config = useConfigurator({
        sections: [
            {
                label: 'Size',
                controls: [
                    {
                        type: 'segmented',
                        name: 'size',
                        options: sizeOptions(['default', 'small', 'medium', 'large']),
                        defaultValue: 'default'
                    }
                ]
            },
            {
                label: 'Fill Mode',
                controls: [
                    {
                        type: 'segmented',
                        name: 'fillMode',
                        options: fillModeOptions(['default', 'solid', 'flat', 'outline']),
                        defaultValue: 'default'
                    }
                ]
            }
        ]
    }) as {
        size: FloatingToolbarProps['size'];
        fillMode: FloatingToolbarProps['fillMode'];
    };

    return (
        <div className="floating-toolbar-demo">
            {!opened && <Button onClick={() => setOpened(true)}>Start call</Button>}
            {opened && (
                <Window
                    className="call-window"
                    title="1:1 with Sharon"
                    width={710}
                    height={610}
                    draggable={false}
                    resizable={false}
                    closeButton={DisabledCloseButton}
                    onClose={() => setOpened(false)}
                >
                    <div className="call-content">
                        <div className="call-status">
                            <div className="call-status-label">Calling</div>
                            <div className="call-name">Sharon Dach</div>
                        </div>
                        <img src={avatarImage} alt="Sharon" className="call-avatar" />
                        <span ref={setToolbarAnchor} className="call-toolbar-anchor" />
                        {toolbarAnchor && (
                            <FloatingToolbar
                                anchor={toolbarAnchor}
                                position="top"
                                ariaLabel="Call controls"
                                className="call-toolbar"
                                size={config.size}
                                fillMode={config.fillMode}
                            >
                                <ToolbarItem>
                                    <Button
                                        fillMode={config.fillMode}
                                        svgIcon={commentIcon}
                                        title="Open chat"
                                        aria-label="Open chat"
                                    />
                                </ToolbarItem>
                                <ToolbarItem>
                                    <Button
                                        fillMode={config.fillMode}
                                        svgIcon={usersIcon}
                                        title="Show participants"
                                        aria-label="Show participants"
                                    />
                                </ToolbarItem>
                                <ToolbarSeparator />
                                <ToolbarItem>
                                    <Button
                                        fillMode={config.fillMode}
                                        svgIcon={videoExternalIcon}
                                        title="Turn camera on"
                                        aria-label="Turn camera on"
                                    />
                                </ToolbarItem>
                                <ToolbarItem>
                                    <Button
                                        fillMode={config.fillMode}
                                        svgIcon={microphoneIcon}
                                        title="Mute microphone"
                                        aria-label="Mute microphone"
                                    />
                                </ToolbarItem>
                                <ToolbarSeparator />
                                <ToolbarItem>
                                    <Button
                                        fillMode={config.fillMode}
                                        svgIcon={cancelIcon}
                                        title="End call"
                                        aria-label="End call"
                                        onClick={() => setOpened(false)}
                                    />
                                </ToolbarItem>
                            </FloatingToolbar>
                        )}
                    </div>
                </Window>
            )}
        </div>
    );
};

export default App;
