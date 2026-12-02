import * as React from 'react';
import { Editor, EditorMountEvent, EditorTools, EditorUtils, ProseMirror } from '@progress/kendo-react-editor';

const { Bold, Italic, Underline, Undo, Redo } = EditorTools;
const { EditorState, EditorView, Plugin, PluginKey } = ProseMirror;
const { imageResizing } = EditorUtils;

const content = '<p>Paste or drop an image here, and then click it to resize it.</p>';

const sampleImageUrl = `${import.meta.env.VITE_REACT_DEMOS_BASE_URL || ''}./assets/editor/react-kendoka.png`;

const insertImageFile = (view: ProseMirror.EditorView, file: File, position: number | null) => {
    const nodeType = view.state.schema.nodes.image;

    if (!EditorUtils.canInsert(view.state, nodeType)) {
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        const image = nodeType.createAndFill({ src: reader.result });

        if (!image) {
            return;
        }

        if (position !== null) {
            view.dispatch(view.state.tr.insert(position, image));
        } else {
            EditorUtils.insertNode(view, image, true);
        }
    };
    reader.readAsDataURL(file);
};

const handleImages = (view: ProseMirror.EditorView, event: ClipboardEvent | DragEvent) => {
    const items = event instanceof ClipboardEvent ? event.clipboardData?.files : event.dataTransfer?.files;
    const files = Array.from(items || []).filter((file) => file.type.startsWith('image/'));

    if (!files.length) {
        return false;
    }

    event.preventDefault();

    const position =
        event instanceof DragEvent ? view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos ?? null : null;

    files.forEach((file) => insertImageFile(view, file, position));

    return true;
};

const insertImagePlugin = () =>
    new Plugin({
        key: new PluginKey('insert-image-plugin'),
        props: {
            handleDOMEvents: {
                paste: (view, event) => handleImages(view, event),
                drop: (view, event) => handleImages(view, event)
            }
        }
    });

const App = () => {
    const onMount = (event: EditorMountEvent) => {
        const { plugins, doc } = event.viewProps.state;

        return new EditorView(
            { mount: event.dom },
            {
                ...event.viewProps,
                state: EditorState.create({
                    doc,
                    plugins: [imageResizing(), insertImagePlugin(), ...plugins]
                })
            }
        );
    };

    return (
        <div>
            <img src={sampleImageUrl} alt="Sample image" height={120} style={{ display: 'block', marginBottom: 12 }} />
            <Editor
                onMount={onMount}
                tools={[
                    [Bold, Italic, Underline],
                    [Undo, Redo]
                ]}
                contentStyle={{ height: 320 }}
                defaultContent={content}
            />
        </div>
    );
};

export default App;
