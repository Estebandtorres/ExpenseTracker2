import { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../services/firebase';

const SETTINGS_STORAGE_KEY = '@expensetracker/settings';

const DEFAULT_SETTINGS = {
  notifications: true,
  darkMode: false,
};

function readStoredSettings() {
  try {
    const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!stored) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(stored);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
    return DEFAULT_SETTINGS;
  } catch (error) {
    console.error('JSON de ajustes dañado en localStorage:', error);
    return DEFAULT_SETTINGS;
  }
}

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [settings, setSettings] = useState(readStoredSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  // Suscripción en tiempo real a la colección "expenses" en Cloud Firestore
  useEffect(() => {
    const expensesQuery = query(
      collection(db, 'expenses'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      expensesQuery,
      (snapshot) => {
        const items = snapshot.docs.map((docSnap) => {
          const data = docSnap.data({ serverTimestamps: 'estimate' });
          const createdAt =
            data.createdAt && typeof data.createdAt.toDate === 'function'
              ? data.createdAt.toDate().toISOString()
              : data.createdAt || new Date().toISOString();

          return {
            id: docSnap.id,
            title: data.title || '',
            amount: Number(data.amount) || 0,
            category: data.category || 'Otros',
            notes: data.notes || '',
            createdAt,
            hasPendingWrites: docSnap.metadata.hasPendingWrites,
          };
        });

        setExpenses(items);
        setIsLoaded(true);
      },
      (error) => {
        console.error('Error al escuchar gastos en Firestore:', error);
        setIsLoaded(true);
      }
    );

    return () => unsubscribe();
  }, []);

  // Capa 1: los ajustes siguen guardándose localmente en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Error al guardar ajustes en localStorage:', error);
    }
    document.body.classList.toggle('dark-mode', Boolean(settings.darkMode));
  }, [settings]);

  // Alta sin await bloqueante para soportar Optimistic UI sin conexión
  const addExpense = (data) => {
    addDoc(collection(db, 'expenses'), {
      title: data.title,
      amount: Number(data.amount),
      category: data.category,
      notes: data.notes || '',
      createdAt: serverTimestamp(),
    }).catch((error) => {
      console.error('Error al guardar gasto en Firestore:', error);
    });
  };

  // Baja en Firestore
  const removeExpense = (id) => {
    deleteDoc(doc(db, 'expenses', id)).catch((error) => {
      console.error('Error al eliminar gasto en Firestore:', error);
    });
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
    throw new Error('useExpenses debe usarse dentro de un ExpensesProvider');
  }
  return context;
}