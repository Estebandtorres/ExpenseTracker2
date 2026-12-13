import { useParams, useNavigate } from "react-router-dom";
import { useExpenses } from "../context/ExpensesContext";
import CategoryBadge from "../components/CategoryBadge";
import "../styles/ExpenseDetailScreen.css";

export default function ExpenseDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { expenses, removeExpense } = useExpenses();

  const gasto = expenses.find((item) => item.id === id);

  if (!gasto) {
    return (
      <div className="detail-container">
        <header className="detail-header">
          <button
            type="button"
            className="btn-back"
            onClick={() => navigate("/expenses")}
          >
            ← Volver
          </button>
          <h1>Detalle del Gasto</h1>
        </header>

        <main>
          <section className="not-found-card" role="alert">
            <h2>Gasto no encontrado</h2>
            <p>
              No existe ningún movimiento registrado con el identificador{" "}
              <strong>#{id}</strong>.
            </p>
            <button
              type="button"
              className="btn-back"
              onClick={() => navigate("/expenses")}
            >
              Regresar al listado
            </button>
          </section>
        </main>
      </div>
    );
  }

  const formattedDate = gasto.createdAt
    ? new Date(gasto.createdAt).toLocaleDateString("es-AR")
    : "";

  const handleDelete = () => {
    const confirmado = window.confirm(
      `¿Seguro que querés eliminar "${gasto.title}"?`,
    );
    if (!confirmado) return;

    removeExpense(gasto.id);
    navigate("/expenses", { replace: true });
  };

  return (
    <div className="detail-container">
      <header className="detail-header">
        <button type="button" className="btn-back" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <h1>Detalle del Gasto</h1>
      </header>

      <main>
        <article className="detail-card">
          <div className="detail-top">
            <h2 className="detail-title">{gasto.title}</h2>
            <span className="detail-amount">
              ${Number(gasto.amount).toLocaleString("es-AR")}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Categoría</span>
            <CategoryBadge category={gasto.category} />
          </div>

          <div className="detail-row">
            <span className="detail-label">Fecha</span>
            <span className="detail-value">{formattedDate}</span>
          </div>

          <div className="detail-notes-box">
            <span className="detail-label">Notas</span>
            <p className="detail-notes-text">
              {gasto.notes || "Sin notas adicionales"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDelete}
            style={{
              marginTop: "16px",
              width: "100%",
              minHeight: "46px",
              borderRadius: "12px",
              border: "none",
              backgroundColor: "#ef4444",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Eliminar gasto
          </button>
        </article>
      </main>
    </div>
  );
}
