import { getCategory } from '../lib/activities';

export default function CategoryBadge({ value }) {
  const category = getCategory(value);
  if (!category) return null;
  return <span className={'badge badge--' + category.color}>{category.label}</span>;
}
