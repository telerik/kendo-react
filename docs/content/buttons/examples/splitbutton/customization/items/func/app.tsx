import * as React from 'react';

import { SplitButton } from '@progress/kendo-react-buttons';

interface Item {
    text: string;
}

const itemRender = ({ item, itemIndex }: { item: Item; itemIndex: number }) => (
    <em>{`action #${itemIndex}: ${item.text}`}</em>
);
const items: Item[] = [{ text: 'Save as' }, { text: 'Upload to drive' }];
const App = () => {
    return <SplitButton itemRender={itemRender} items={items} text="Save" />;
};
export default App;
