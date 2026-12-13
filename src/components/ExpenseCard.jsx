import { Link } from 'react-router-dom';
import CategoryBadge from './CategoryBadge';

export default function ExpenseCard({ gasto }) {
  return (
    <article className="expense-card">
      <Link
        to={`/expenses/${gasto.id}`}
        className="expense-card-link"
        aria-label={`Ver detalle de ${gasto.descripcion} por $${gasto.monto}`}
      >
        <div className="expense-card-info">
          <h2 className="expense-card-title">{gasto.descripcion}</h2>
          <div className="expense-card-meta">
            <CategoryBadge categoria={gasto.categoria} />
            <span className="expense-card-date">{gasto.fecha}</span>
          </div>
        </div>

        <div className="expense-card-right">
          <span className="expense-card-amount">
            ${gasto.monto.toLocaleString('es-AR')}
          </span>
          <span className="expense-card-arrow" aria-hidden="true">›</span>
        </div>
      </Link>
    </article>
  );
}