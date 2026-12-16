import { NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import './Layout.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">УЧЕТ ОБОРУДОВАНИЯ</div>
        <nav>
          <NavLink to="/equipment" className="nav-link">Оборудование</NavLink>
          <NavLink to="/categories" className="nav-link">Категории</NavLink>
          <NavLink to="/employees" className="nav-link">Сотрудники</NavLink>
        </nav>
      </aside>
      <main className="content">
        {children}
      </main>
    </div>
  );
}