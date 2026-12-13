import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useExpenses } from "../context/ExpensesContext";
import { CATEGORIES } from "../data/categories";
import "../styles/NewExpenseModal.css";

export default function NewExpenseModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const { addExpense } = useExpenses();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const dialogNode = dialogRef.current;
    if (!dialogNode) return;

    if (isOpen && !dialogNode.open) {
      dialogNode.showModal();
    } else if (!isOpen && dialogNode.open) {
      dialogNode.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setError("");
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const numericAmount = Number(String(amount).replace(",", "."));

    if (!cleanTitle) {
      setError("Ingresá un nombre para el gasto.");
      return;
    }

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError("El monto debe ser un número mayor a 0.");
      return;
    }

    addExpense({
      title: cleanTitle,
      amount: numericAmount,
      category,
      notes: notes.trim(),
    });

    setTitle("");
    setAmount("");
    setCategory(CATEGORIES[0].name);
    setNotes("");
    setError("");
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      className="bottom-sheet-dialog"
      aria-labelledby="modal-gasto-titulo"
    >
      <div className="dialog-handle" aria-hidden="true" />

      <div className="dialog-header">
        <h2 id="modal-gasto-titulo">Registrar Nuevo Gasto</h2>
      </div>

      <form onSubmit={handleSubmit} className="expense-form" noValidate>
        <div className="form-group">
          <label htmlFor="gasto-nombre">Nombre del gasto</label>
          <input
            id="gasto-nombre"
            type="text"
            placeholder="Ej. Supermercado"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="gasto-monto">Monto ($)</label>
          <input
            id="gasto-monto"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="any"
            placeholder="Ej. 25000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <span className="form-group-label" id="categoria-label">
            Categoría
          </span>
          <div
            className="category-chips"
            role="group"
            aria-labelledby="categoria-label"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip-btn ${category === cat.name ? "selected" : ""}`}
                aria-pressed={category === cat.name}
                onClick={() => setCategory(cat.name)}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="gasto-notas">Notas (opcional)</label>
          <input
            id="gasto-notas"
            type="text"
            placeholder="Ej. Compra semanal"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && (
          <p
            className="form-feedback"
            role="alert"
            style={{ backgroundColor: "#fee2e2", color: "#991b1b" }}
          >
            {error}
          </p>
        )}

        <div className="dialog-actions">
          <button type="submit" className="btn-primary">
            Guardar
          </button>
          <button type="button" className="btn-secondary" onClick={handleClose}>
            Cancelar
          </button>
        </div>
      </form>
    </dialog>,
    document.body,
  );
}
