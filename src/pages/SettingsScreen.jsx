import { useState } from 'react';
import '../styles/SettingsScreen.css';

export default function SettingsScreen() {
  const [notificaciones, setNotificaciones] = useState(true);
  const [resumenSemanal, setResumenSemanal] = useState(false);

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  return (
    <div className="settings-container">
      <header className="settings-header">
        <h1>Ajustes</h1>
        <p className="settings-subtitle">Preferencias e información de la aplicación</p>
      </header>

      <main className="settings-main">
        <section className="settings-card" aria-label="Preferencias">
          <h2>Preferencias</h2>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-title">Recordatorios diarios</span>
              <span className="setting-desc">Aviso para registrar los gastos del día</span>
            </div>
            <button
              type="button"
              className={`toggle-btn ${notificaciones ? 'active' : ''}`}
              aria-pressed={notificaciones}
              onClick={() => setNotificaciones((prev) => !prev)}
            >
              {notificaciones ? 'Activo' : 'Inactivo'}
            </button>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-title">Resumen semanal</span>
              <span className="setting-desc">Mostrar reporte consolidado los domingos</span>
            </div>
            <button
              type="button"
              className={`toggle-btn ${resumenSemanal ? 'active' : ''}`}
              aria-pressed={resumenSemanal}
              onClick={() => setResumenSemanal((prev) => !prev)}
            >
              {resumenSemanal ? 'Activo' : 'Inactivo'}
            </button>
          </div>
        </section>

        <section className="settings-card" aria-label="Información de la PWA">
          <h2>Información de la App</h2>

          <div className="about-item">
            <span className="about-label">Aplicación</span>
            <span className="about-value">ExpenseTracker PWA</span>
          </div>

          <div className="about-item">
            <span className="about-label">Versión</span>
            <span className="about-value">2.0.0 (Sprint 2)</span>
          </div>

          <div className="about-item">
            <span className="about-label">Moneda</span>
            <span className="about-value">ARS ($)</span>
          </div>

          <div className="about-item">
            <span className="about-label">Modo de ejecución</span>
            <span className="about-value">
              {isStandalone ? 'App Instalada (Standalone)' : 'Navegador Web'}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}