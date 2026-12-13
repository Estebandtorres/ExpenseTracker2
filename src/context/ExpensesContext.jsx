import { createContext, useContext, useState, useEffect } from "react";

const EXPENSES_STORAGE_KEY = "@expensetracker/expenses";
const SETTINGS_STORAGE_KEY = "@expensetracker/settings";

const DEFAULT_SETTINGS = {
  notifications: true,
  darkMode: false,
};

function readStoredExpenses() {
  try {
    const stored = localStorage.getItem(EXPENSES_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(
      "JSON de gastos dañado en localStorage, iniciando vacío:",
      error,
    );
    return [];
  }
}

function readStoredSettings() {
  try {
    const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!stored) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(stored);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
    return DEFAULT_SETTINGS;
  } catch (error) {
    console.error(
      "JSON de ajustes dañado en localStorage, usando valores por defecto:",
      error,
    );
    return DEFAULT_SETTINGS;
  }
}

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState(readStoredExpenses);
  const [settings, setSettings] = useState(readStoredSettings);
  const [isLoaded] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error("Error al guardar gastos en localStorage:", error);
    }
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error("Error al guardar ajustes en localStorage:", error);
    }
    document.body.classList.toggle("dark-mode", Boolean(settings.darkMode));
  }, [settings]);

  const addExpense = (data) => {
    const newExpense = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title: data.title,
      amount: Number(data.amount),
      category: data.category,
      notes: data.notes || "",
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const removeExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const updateSettings = (partialSettings) => {
    setSettings((prev) => ({ ...prev, ...partialSettings }));
  };

  return (
    <ExpensesContext.Provider
      value={{
        expenses,
        isLoaded,
        addExpense,
        removeExpense,
        settings,
        updateSettings,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpensesContext);
  if (!context) {
    throw new Error("useExpenses debe usarse dentro de un ExpensesProvider");
  }
  return context;
}
