import { getCategoryMeta } from '../data/categories';

export default function CategoryBadge({ category }) {
  const meta = getCategoryMeta(category);

  return (
    <span
      className="category-badge"
      style={{
        backgroundColor: `${meta.color}20`,
        color: meta.color,
        border: `1px solid ${meta.color}55`,
        padding: '4px 10px',
        borderRadius: '999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      <span aria-hidden="true">{meta.icon}</span>
      {meta.name}
    </span>
  );
}