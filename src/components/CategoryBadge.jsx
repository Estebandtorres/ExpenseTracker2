const CATEGORY_COLORS = {
  Alimentación: { bg: '#dcfce7', text: '#166534' },
  Transporte: { bg: '#dbeafe', text: '#1e40af' },
  Servicios: { bg: '#fef3c7', text: '#92400e' },
  Salud: { bg: '#fce7f3', text: '#9d174d' },
  Ocio: { bg: '#f3e8ff', text: '#6b21a8' },
};

export default function CategoryBadge({ categoria }) {
  const colors = CATEGORY_COLORS[categoria] || { bg: '#e2e8f0', text: '#334155' };

  return (
    <span
      className="category-badge"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        padding: '4px 10px',
        borderRadius: '999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        display: 'inline-block',
      }}
    >
      {categoria}
    </span>
  );
}