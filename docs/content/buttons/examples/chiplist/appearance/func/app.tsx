import * as React from 'react';
import { ChipList, Chip, ChipProps } from '@progress/kendo-react-buttons';
import {
  useConfigurator,
  sizeOptions,
  roundedOptions,
  fillModeOptions,
  themeColorOptions,
} from '@docs-shared/configurator';

import './styles.css';

const data = [
  { text: 'Ketchup', value: 'ketchup' },
  { text: 'Mustard', value: 'mustard' },
  { text: 'Mayonnaise', value: 'mayonnaise' },
];

const App = () => {
  const config = useConfigurator({
    sections: [
      {
        label: 'Size',
        controls: [
          {
            type: 'segmented',
            name: 'size',
            options: sizeOptions(['default', 'small', 'medium', 'large']),
            defaultValue: 'default',
          },
        ],
      },
      {
        label: 'Roundness',
        controls: [
          {
            type: 'segmented',
            name: 'rounded',
            options: roundedOptions(['default', 'none', 'small', 'medium', 'large', 'full']),
            defaultValue: 'default',
          },
        ],
      },
      {
        label: 'Fill Mode',
        controls: [
          {
            type: 'segmented',
            name: 'fillMode',
            options: fillModeOptions(['default', 'solid', 'outline']),
            defaultValue: 'default',
          },
        ],
      },
      {
        label: 'Theme Color',
        controls: [
          {
            type: 'dropdown',
            name: 'themeColor',
            options: themeColorOptions(['base', 'info', 'success', 'warning', 'error']),
            defaultValue: 'base',
          },
        ],
      },
    ],
  }) as {
    size: ChipProps['size'];
    rounded: ChipProps['rounded'];
    fillMode: ChipProps['fillMode'];
    themeColor: ChipProps['themeColor'];
  };

  return (
    <div className="example-wrapper-center">
      <ChipList
        data={data}
        size={config.size}
        selection={'multiple'}
        chip={(props: ChipProps) => (
          <Chip
            {...props}
            rounded={config.rounded}
            fillMode={config.fillMode}
            themeColor={config.themeColor}
          />
        )}
      />
    </div>
  );
};

export default App;
