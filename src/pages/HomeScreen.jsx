import { useState } from "react";
import { Link } from "react-router-dom";
import { useExpenses } from "../context/ExpensesContext";
import InstallBanner from "../components/InstallBanner";
import NewExpenseModal from "../components/NewExpenseModal";
import "../styles/HomeScreen.css";

export default function HomeScreen() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { expenses } = useExpenses();

  const totalGastos = expenses.reduce(
    (acc, gasto) => acc + Number(gasto.amount),
    0,
  );
  const cantidadMovimientos = expenses.length;

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>ExpenseTracker</h1>
        <p className="home-welcome">¡Bienvenido a tu control de gastos!</p>
        <p className="home-description">
          Registrá tus gastos diarios, organizalos por categoría y consultá tu
          resumen financiero en cualquier momento.
        </p>
      </header>

      <main className="home-main">
        <InstallBanner />

        <section className="summary-card" aria-label="Resumen de gastos">
          <h2>Resumen General</h2>
          <div className="summary-metrics">
            <div className="metric-box">
              <span className="metric-label">Total registrado</span>
              <span className="metric-value highlight">
                ${totalGastos.toLocaleString("es-AR")}
              </span>
            </div>
            <div className="metric-box">
              <span className="metric-label">Movimientos</span>
              <span className="metric-value">{cantidadMovimientos}</span>
            </div>
          </div>

          {expenses.length === 0 && (
            <p
              style={{
                color: "#64748b",
                fontSize: "0.9rem",
                textAlign: "center",
                marginTop: "12px",
              }}
            >
              Todavía no registraste gastos
            </p>
          )}
        </section>

        <section className="quick-actions" aria-label="Accesos rápidos">
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            + Registrar Nuevo Gasto
          </button>

          <Link to="/expenses" className="btn-secondary">
            Ver Listado Completo
          </Link>
        </section>
      </main>

      <NewExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
