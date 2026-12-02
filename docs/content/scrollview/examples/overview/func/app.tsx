import * as React from 'react';

import { ScrollView } from '@progress/kendo-react-scrollview';
import { Item, items } from './data';
import './styles.css';

const App = () => {
    return (
        <ScrollView style={{ width: '100%', height: '500px' }} arrows={true} pageable={true}>
            {items.map((item: Item, index: number) => (
                <div key={index} className="scrollview-item">
                    <h2 className="demo-title">{item.title}</h2>
                    {item.url && <img className="scrollview-image" src={item.url} alt={item.title} draggable={false} />}
                </div>
            ))}
        </ScrollView>
    );
};

export default App;
