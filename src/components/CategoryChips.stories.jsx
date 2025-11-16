import { CategoryChips } from '../CategoryChips';
import { useState } from 'react';

export default {
  title: 'Components/CategoryChips',
  component: CategoryChips,
};

export const SingleSelect = {
  render: () => {
    const [selected, setSelected] = useState(null);
    return <CategoryChips selected={selected} onChange={setSelected} />;
  },
};

export const MultiSelect = {
  render: () => {
    const [selected, setSelected] = useState([]);
    return <CategoryChips selected={selected} onChange={setSelected} multiple />;
  },
};
