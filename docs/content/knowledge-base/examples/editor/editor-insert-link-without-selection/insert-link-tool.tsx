import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import { Input, InputChangeEvent } from '@progress/kendo-react-inputs';
import { sanitizeUrl } from '@progress/kendo-react-common';
import { EditorTools, EditorUtils } from '@progress/kendo-react-editor';
import { linkIcon } from '@progress/kendo-svg-icons';

export const InsertLinkAtCaret = (props: EditorTools.LinkProps) => {
    const { view } = props;
    const [opened, setOpened] = React.useState<boolean>(false);
    const [address, setAddress] = React.useState<string>('');
    const [text, setText] = React.useState<string>('');

    const canInsert = !!view && EditorUtils.canInsert(view.state, view.state.schema.nodes.text);

    const closeDialog = () => {
        setOpened(false);
        setAddress('');
        setText('');
        view?.focus();
    };

    const insertLink = () => {
        const href = sanitizeUrl(address);

        if (!view || !href || !text) {
            return;
        }

        const { schema } = view.state;
        const linkMark = schema.marks.link.create({ href });

        // Passing `false` stops the transaction from replacing the link mark with the marks at the caret.
        view.dispatch(view.state.tr.replaceSelectionWith(schema.text(text, [linkMark]), false).scrollIntoView());
        closeDialog();
    };

    return (
        <>
            <Button
                svgIcon={linkIcon}
                title="Insert link at caret"
                disabled={!canInsert}
                onClick={() => setOpened(true)}
                onMouseDown={(e) => e.preventDefault()}
                onPointerDown={(e) => e.preventDefault()}
            />
            {opened && (
                <Dialog title="Insert link at caret" onClose={closeDialog} width={400}>
                    <Input
                        label="Web address"
                        value={address}
                        onChange={(e: InputChangeEvent) => setAddress(String(e.value))}
                    />
                    <Input
                        label="Link text"
                        value={text}
                        onChange={(e: InputChangeEvent) => setText(String(e.value))}
                    />
                    <DialogActionsBar>
                        <Button onClick={closeDialog}>Cancel</Button>
                        <Button themeColor="primary" onClick={insertLink}>
                            Insert
                        </Button>
                    </DialogActionsBar>
                </Dialog>
            )}
        </>
    );
};
