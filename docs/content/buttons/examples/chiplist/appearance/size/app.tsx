import * as React from 'react';
import { ChipList } from '@progress/kendo-react-buttons';

import './styles.css';

const sizes = ['small', 'medium', 'large'] as const;

const App = () => {
  return (
    <div>
      {sizes.map((size) => (
        <ChipList
          key={size}
          size={size}
          data={[{ text: size, value: size }]}
          selection={'multiple'}
        />
      ))}
    </div>
  );
};

export default App;
