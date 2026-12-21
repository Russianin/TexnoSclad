import { useEffect, useState } from 'react';
import { fetchEmployees, fetchEquipment } from '../api';
import type { Employee, Equipment } from '../api';

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchEmployees(), fetchEquipment()]).then(([emps, eq]) => {
      setEmployees(emps);
      setEquipment(eq);
      setLoading(false);
    });
  }, []);

  const countByEmployee = (id: number) => equipment.filter(e => e.employees_id === id).length;

  if (loading) return <div className="loader"><div className="spinner" /> Загрузка...</div>;

  return (
    <div>
      <div className="header">
        <h1 className="pageTitle">Сотрудники</h1>
        <p className="subtitle">Всего: {employees.length}</p>
      </div>
      <div className="cardGrid">
        {employees.map(emp => (
          <div key={emp.id} className="card">
            <span className="icon">👥</span>
            <span className="cardName">{emp.full_name}</span>
            <span className="cardDept">{emp.department}</span>
            <span className="cardCount">Закреплено: {countByEmployee(emp.id)} ед.</span>
          </div>
        ))}
      </div>
    </div>
  );
}