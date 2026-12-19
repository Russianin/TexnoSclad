import { useEffect, useState } from 'react';
import { fetchEmployees, fetchEquipment, Employee, Equipment } from '../api';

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

  const countByEmployee = (employeeId: number) =>
    equipment.filter(e => e.employees_id === employeeId).length;

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>Сотрудники</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {employees.map(emp => (
          <div key={emp.id} style={{ background: 'white', padding: 20, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <h3>{emp.full_name}</h3>
            <p style={{ color: '#6b7c74' }}>{emp.department}</p>
            <p style={{ color: '#6b7c74' }}>Закреплено: {countByEmployee(emp.id)} ед.</p>
          </div>
        ))}
      </div>
    </div>
  );
}