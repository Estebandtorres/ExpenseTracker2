import { useState } from 'react';
import { useExpenses } from '../context/ExpensesContext';
import ExpenseCard from '../components/ExpenseCard';
import NewExpenseModal from '../components/NewExpenseModal';
import '../styles/ExpensesScreen.css';

export default function ExpensesScreen() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { expenses } = useExpenses();

  const total = expenses.reduce((acc, item) => acc + Number(item.amount), 0);

  return (
    <div className="expenses-container">
      <header className="expenses-header">
        <div>
          <h1>Mis Gastos</h1>
          <p className="expenses-subtitle">
            Total: <strong>${total.toLocaleString('es-AR')}</strong> (
            {expenses.length} movimientos)
          </p>
        </div>

        <button
          type="button"
          className="btn-add-small"
          onClick={() => setIsModalOpen(true)}
        >
          + Nuevo
        </button>
      </header>

      <main>
        {expenses.length === 0 ? (
          <p
            style={{
              textAlign: 'center',
              color: '#64748b',
              marginTop: '32px',
              fontSize: '1rem',
            }}
          >
            Todavía no registraste gastos
          </p>
        ) : (
          <ul className="expenses-list" aria-label="Listado de gastos">
            {expenses.map((gasto) => (
              <li key={gasto.id}>
                <ExpenseCard gasto={gasto} />
              </li>
            ))}
          </ul>
        )}
      </main>

      <NewExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}