import { useEffect, useState } from 'react';
import { fetchEquipment } from '../api';
import type { Equipment } from '../api';

export default function EquipmentList() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEquipment()
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>Оборудование</h1>
      <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Инв. №</th>
            <th>Название</th>
            <th>Категория</th>
            <th>Производитель / Модель</th>
            <th>Статус</th>
            <th>Ответственный</th>
            <th>Местоположение</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.inv_num}</td>
              <td>{item.name}</td>
              <td>{item.category_name}</td>
              <td>{item.manufactured} / {item.model}</td>
              <td>{item.status}</td>
              <td>{item.employee_name || '—'}</td>
              <td>{item.location_name}</td>
              <td>👁️ ✏️ 🗑️</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}