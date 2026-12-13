import { Outlet, NavLink } from 'react-router-dom';
import '../styles/MainLayout.css';

export default function MainLayout() {
  return (
    <div className="app-shell">
      <div className="content-area">
        <Outlet />
      </div>

      <nav className="bottom-nav" aria-label="Navegación principal">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}
        >
          <span className="tab-icon" aria-hidden="true">🏠</span>
          <span className="tab-label">Inicio</span>
        </NavLink>

        <NavLink
          to="/expenses"
          className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}
        >
          <span className="tab-icon" aria-hidden="true">📋</span>
          <span className="tab-label">Gastos</span>
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}
        >
          <span className="tab-icon" aria-hidden="true">⚙️</span>
          <span className="tab-label">Ajustes</span>
        </NavLink>
      </nav>
    </div>
  );
}
