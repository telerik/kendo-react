import * as React from 'react';
import { SvgIcon } from '@progress/kendo-react-common';
import { infoCircleIcon, xIcon } from '@progress/kendo-svg-icons';
import './info-popup.css';

const AUTO_CLOSE_DELAY = 7000;

export interface InfoPopupProps {
    children: React.ReactNode;
}

export const InfoPopup = ({ children }: InfoPopupProps) => {
    const isEmbedded = window.self !== window.top;
    const embeddedClassName = isEmbedded ? ' info-popup-embedded' : '';
    const [show, setShow] = React.useState(false);
    const [isFirstOpen, setIsFirstOpen] = React.useState(false);
    const [accentExpanded, setAccentExpanded] = React.useState(false);
    const autoDismissing = React.useRef(false);
    const anchorRef = React.useRef<HTMLButtonElement>(null);

    // Stop the auto-close timer once the user manually opens or closes the popup,
    // so it stays open until they close it themselves.
    const cancelAutoClose = () => {
        autoDismissing.current = false;
        setIsFirstOpen(false);
        setAccentExpanded(false);
    };

    // Open the popup by default when the demo loads, play the accent bar's dot-to-line
    // entrance animation, and auto-close the popup after a delay.
    React.useEffect(() => {
        autoDismissing.current = true;
        setShow(true);
        setIsFirstOpen(true);

        // Two nested animation frames let the browser paint the collapsed dot first,
        // so the following width change is picked up as a CSS transition.
        let expandRafId = 0;
        const startRafId = window.requestAnimationFrame(() => {
            expandRafId = window.requestAnimationFrame(() => setAccentExpanded(true));
        });

        const closeTimeout = window.setTimeout(() => {
            if (autoDismissing.current) {
                setShow(false);
            }
        }, AUTO_CLOSE_DELAY);

        return () => {
            window.cancelAnimationFrame(startRafId);
            window.cancelAnimationFrame(expandRafId);
            window.clearTimeout(closeTimeout);
        };
    }, []);

    return (
        <>
            {show && (
                <div className={`info-popup${embeddedClassName}`}>
                    <div className="info-popup-header">
                        {isFirstOpen && (
                            <span
                                className={`info-popup-accent${
                                    accentExpanded ? ' info-popup-accent--expanded' : ''
                                }`}
                            />
                        )}
                        <span className="info-popup-title">
                            <SvgIcon
                                icon={infoCircleIcon}
                                className="info-popup-icon"
                                style={{ width: 16, height: 16 }}
                            />
                            <span>Info</span>
                        </span>
                        <button
                            type="button"
                            className="info-popup-close"
                            onClick={() => {
                                cancelAutoClose();
                                setShow(false);
                            }}
                            title="Close"
                            aria-label="Close"
                        >
                            <SvgIcon icon={xIcon} style={{ width: 16, height: 16 }} />
                        </button>
                    </div>
                    <div className="info-popup-content">{children}</div>
                </div>
            )}
            <div
                className={`info-popup-anchor-container${show ? ' selected' : ''}${embeddedClassName}`}
            >
                <button
                    ref={anchorRef}
                    type="button"
                    className="info-popup-anchor"
                    onClick={() => {
                        cancelAutoClose();
                        setShow(!show);
                    }}
                    title="Info"
                    aria-label="Info"
                    aria-pressed={show}
                >
                    <SvgIcon icon={infoCircleIcon} style={{ width: 16, height: 16 }} />
                </button>
            </div>
        </>
    );
};

export default InfoPopup;
