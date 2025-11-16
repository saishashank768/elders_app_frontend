import { CATEGORIES } from '@design-system/tokens';
import clsx from 'clsx';

export const CategoryChips = ({ selected, onChange, multiple = false }) => {
  const handleClick = (categoryId) => {
    if (multiple) {
      if (selected.includes(categoryId)) {
        onChange(selected.filter((id) => id !== categoryId));
      } else {
        onChange([...selected, categoryId]);
      }
    } else {
      onChange(selected === categoryId ? null : categoryId);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => {
        const isSelected = multiple
          ? selected.includes(category.id)
          : selected === category.id;

        return (
          <button
            key={category.id}
            onClick={() => handleClick(category.id)}
            className={clsx(
              'px-4 py-2 rounded-full font-medium text-sm transition-all duration-200',
              isSelected
                ? 'bg-primary text-white shadow-subtle'
                : 'bg-neutral-100 text-text hover:bg-neutral-200'
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryChips;
