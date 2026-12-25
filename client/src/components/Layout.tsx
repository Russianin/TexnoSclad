import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  useLocation();
  const navigate = useNavigate();
  const authed = !!localStorage.getItem('token');
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">
          <img src="/icons/logo.png" alt="Логотип" className="logo-icon" />
          <span className="logo-text">УЧЕТ<br />ОБОРУДОВАНИЯ</span>
        </div>
        <nav>
          <NavLink to="/equipment" className="nav-link">
            <img src="/icons/equipment.png" alt="" className="nav-icon" />
            Оборудование
          </NavLink>
          <NavLink to="/categories" className="nav-link">
            <img src="/icons/category.png" alt="" className="nav-icon" />
            Категории
          </NavLink>
          <NavLink to="/employees" className="nav-link">
            <img src="/icons/employee.png" alt="" className="nav-icon" />
            Сотрудники
          </NavLink>
        </nav>
        {authed ? (
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('role');
              window.location.href = '/login';
            }}
          >
            Выйти
          </button>
        ) : (
          <button className="logout-btn" onClick={() => navigate('/login')}>
            Войти
          </button>
        )}
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}