import { useState } from 'react';
import { mockExpenses } from '../data/mockExpenses';
import ExpenseCard from '../components/ExpenseCard';
import NewExpenseModal from '../components/NewExpenseModal';
import '../styles/ExpensesScreen.css';

export default function ExpensesScreen() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const total = mockExpenses.reduce((acc, item) => acc + item.monto, 0);

  return (
    <div className="expenses-container">
      <header className="expenses-header">
        <div>
          <h1>Mis Gastos</h1>
          <p className="expenses-subtitle">
            Total: <strong>${total.toLocaleString('es-AR')}</strong> ({mockExpenses.length} movimientos)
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
        <ul className="expenses-list" aria-label="Listado de gastos">
          {mockExpenses.map((gasto) => (
            <li key={gasto.id}>
              <ExpenseCard gasto={gasto} />
            </li>
          ))}
        </ul>
      </main>

      <NewExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}