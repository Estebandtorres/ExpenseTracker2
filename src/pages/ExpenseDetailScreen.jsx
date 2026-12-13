import { useParams, useNavigate } from 'react-router-dom';
import { mockExpenses } from '../data/mockExpenses';
import CategoryBadge from '../components/CategoryBadge';
import '../styles/ExpenseDetailScreen.css';

export default function ExpenseDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();

  const gasto = mockExpenses.find((item) => item.id === id);

  if (!gasto) {
    return (
      <div className="detail-container">
        <header className="detail-header">
          <button
            type="button"
            className="btn-back"
            onClick={() => navigate(-1)}
          >
            ← Volver
          </button>
          <h1>Detalle del Gasto</h1>
        </header>

        <main>
          <section className="not-found-card" role="alert">
            <h2>Gasto no encontrado</h2>
            <p>
              No existe ningún movimiento registrado con el identificador <strong>#{id}</strong>.
            </p>
            <button
              type="button"
              className="btn-back"
              onClick={() => navigate(-1)}
            >
              Regresar al listado
            </button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <header className="detail-header">
        <button
          type="button"
          className="btn-back"
          onClick={() => navigate(-1)}
        >
          ← Volver
        </button>
        <h1>Detalle del Gasto</h1>
      </header>

      <main>
        <article className="detail-card">
          <div className="detail-top">
            <h2 className="detail-title">{gasto.descripcion}</h2>
            <span className="detail-amount">
              ${gasto.monto.toLocaleString('es-AR')}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Categoría</span>
            <CategoryBadge categoria={gasto.categoria} />
          </div>

          <div className="detail-row">
            <span className="detail-label">Fecha</span>
            <span className="detail-value">{gasto.fecha}</span>
          </div>

          <div className="detail-notes-box">
            <span className="detail-label">Notas</span>
            <p className="detail-notes-text">{gasto.notas}</p>
          </div>
        </article>
      </main>
    </div>
  );
}