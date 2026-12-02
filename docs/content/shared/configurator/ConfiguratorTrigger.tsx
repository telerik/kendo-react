import * as React from 'react';
import { useConfiguratorContext } from './ConfiguratorContext';
import { ConfiguratorPanel } from './ConfiguratorPanel';

export interface ConfiguratorTriggerProps {
    /** Controls whether the floating Component Properties button is rendered. */
    showTrigger?: boolean;
}

/**
 * Floating "Component Properties" trigger button + panel. Renders nothing until a demo
 * registers controls via `useConfigurator(schema)`. Must be rendered inside a
 * `ConfiguratorProvider` — used both by the docs app shell (apps/docs/main.tsx) and by
 * demos exported standalone to StackBlitz/CodeSandbox (see meta-scripts/demos-metadata.js),
 * so it needs to be fully self-contained here rather than duplicated in both places.
 *
 * Positioned at the top-left corner (see configurator.scss `.cfg-trigger`/`.cfg-panel`).
 * docs-builder's own overlay chrome (theme picker, action buttons, the "i" info button)
 * is always right-aligned or bottom-right (see docs-builder's demo.module.scss:
 * `.demoHeader { justify-content: flex-end }`, `.infoWrap { bottom: 12px; right: 12px }`),
 * so the top-left corner is guaranteed free of overlaps in every embedding context —
 * inside docs-builder, opened in a new window, or exported to StackBlitz/CodeSandbox —
 * without needing to detect which context we're in.
 */
export const ConfiguratorTrigger: React.FC<ConfiguratorTriggerProps> = ({ showTrigger = true }) => {
    const { hasConfigurator, open, toggleOpen, setOpen } = useConfiguratorContext();

    const postConfiguratorState = React.useCallback(() => {
        window.parent?.postMessage(
            {
                type: 'configurator-state',
                available: hasConfigurator,
                open
            },
            '*'
        );
    }, [hasConfigurator, open]);

    React.useEffect(() => {
        const handler = (event: MessageEvent) => {
            if (event.data?.type === 'toggle-configurator') {
                toggleOpen();
            }
            if (event.data?.type === 'get-configurator-state') {
                postConfiguratorState();
            }
        };
        window.addEventListener('message', handler);
        return () => window.removeEventListener('message', handler);
    }, [postConfiguratorState, toggleOpen]);

    React.useEffect(() => {
        postConfiguratorState();
    }, [postConfiguratorState]);

    if (!hasConfigurator) return null;

    return (
        <div className={`cfg-trigger-container${showTrigger ? '' : ' trigger-hidden'}`}>
            {open && <ConfiguratorPanel onClose={() => setOpen(false)} />}
            {showTrigger && (
                <button
                    className={`cfg-trigger${open ? ' selected' : ''}`}
                    onClick={toggleOpen}
                    aria-label={open ? 'Hide Component Properties' : 'Show Component Properties'}
                    aria-pressed={open}
                    title="Component Properties"
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            className="cfg-trigger-shape"
                            d="M8.00006 1.49994L5.5 4L8.00006 6.50006L10.5001 4L8.00006 1.49994Z"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            className="cfg-trigger-shape"
                            d="M8.00006 9.49994L5.5 12L8.00006 14.5001L10.5001 12L8.00006 9.49994Z"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            className="cfg-trigger-shape"
                            d="M12.0001 5.49994L9.5 8L12.0001 10.5001L14.5001 8L12.0001 5.49994Z"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            className="cfg-trigger-shape"
                            d="M4.00006 5.49994L1.5 8L4.00006 10.5001L6.50013 8L4.00006 5.49994Z"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            )}
        </div>
    );
};
