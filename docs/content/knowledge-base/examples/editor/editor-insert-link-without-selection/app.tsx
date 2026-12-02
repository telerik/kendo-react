import * as React from 'react';
import { Editor, EditorTools } from '@progress/kendo-react-editor';
import { InsertLinkAtCaret } from './insert-link-tool';

const content =
    '<p>Click in this text without selecting anything. The built-in Link tool is disabled, while the custom tool inserts a link at the caret.</p>';

const App = () => {
    return (
        <Editor
            tools={[[EditorTools.Bold, EditorTools.Link, InsertLinkAtCaret]]}
            defaultContent={content}
            contentStyle={{ height: 200 }}
        />
    );
};

export default App;
