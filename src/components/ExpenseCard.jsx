import { Link } from 'react-router-dom';
import CategoryBadge from './CategoryBadge';

export default function ExpenseCard({ gasto }) {
  const formattedDate = gasto.createdAt
    ? new Date(gasto.createdAt).toLocaleDateString('es-AR')
    : '';

  return (
    <article className="expense-card">
      <Link
        to={`/expenses/${gasto.id}`}
        className="expense-card-link"
        aria-label={`Ver detalle de ${gasto.title} por $${gasto.amount}`}
      >
        <div className="expense-card-info">
          <h2 className="expense-card-title">{gasto.title}</h2>
          <div className="expense-card-meta">
            <CategoryBadge category={gasto.category} />
            <span className="expense-card-date">{formattedDate}</span>
          </div>
        </div>

        <div className="expense-card-right">
          <span className="expense-card-amount">
            ${Number(gasto.amount).toLocaleString('es-AR')}
          </span>
          <span className="expense-card-arrow" aria-hidden="true">›</span>
        </div>
      </Link>
    </article>
  );
}