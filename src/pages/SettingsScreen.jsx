import { useExpenses } from "../context/ExpensesContext";
import "../styles/SettingsScreen.css";

export default function SettingsScreen() {
  const { settings, updateSettings } = useExpenses();

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  return (
    <div className={`settings-container ${settings.darkMode ? "dark" : ""}`}>
      <header className="settings-header">
        <h1>Ajustes</h1>
        <p className="settings-subtitle">
          Preferencias e información de la aplicación
        </p>
      </header>

      <main className="settings-main">
        <section className="settings-card" aria-label="Preferencias">
          <h2>Preferencias</h2>

          <label className="setting-row" htmlFor="switch-notifications">
            <div className="setting-info">
              <span className="setting-title">Notificaciones</span>
              <span className="setting-desc">
                Recordatorios diarios para registrar los gastos del día
              </span>
            </div>
            <input
              id="switch-notifications"
              type="checkbox"
              role="switch"
              className="switch-input"
              checked={settings.notifications}
              onChange={(e) =>
                updateSettings({ notifications: e.target.checked })
              }
            />
          </label>

          <label className="setting-row" htmlFor="switch-dark-mode">
            <div className="setting-info">
              <span className="setting-title">Modo oscuro</span>
              <span className="setting-desc">
                Adaptar la interfaz a colores oscuros
              </span>
            </div>
            <input
              id="switch-dark-mode"
              type="checkbox"
              role="switch"
              className="switch-input"
              checked={settings.darkMode}
              onChange={(e) => updateSettings({ darkMode: e.target.checked })}
            />
          </label>
        </section>

        <section className="settings-card" aria-label="Información de la PWA">
          <h2>Información de la App</h2>

          <div className="about-item">
            <span className="about-label">Aplicación</span>
            <span className="about-value">ExpenseTracker PWA</span>
          </div>

          <div className="about-item">
            <span className="about-label">Versión</span>
            <span className="about-value">3.0.0 (Sprint 3)</span>
          </div>

          <div className="about-item">
            <span className="about-label">Moneda</span>
            <span className="about-value">ARS ($)</span>
          </div>

          <div className="about-item">
            <span className="about-label">Modo de ejecución</span>
            <span className="about-value">
              {isStandalone ? "App Instalada (Standalone)" : "Navegador Web"}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
