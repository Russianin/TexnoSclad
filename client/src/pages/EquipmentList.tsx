import { useEffect, useState } from 'react';
import { fetchEquipment } from '../api';
import type { Equipment } from '../api';

export default function EquipmentList() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchEquipment(search, categoryId, status)
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, categoryId, status]);

  return (
    <div>
      <h1>Оборудование</h1>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Поиск по названию или номеру товара"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', flex: 1, minWidth: '200px' }}
        />
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} style={{ padding: '8px' }}>
          <option value="">Все категории</option>
          <option value="1">Мониторы</option>
          <option value="2">Ноутбуки</option>
          <option value="3">Периферия</option>
          <option value="4">ПК</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '8px' }}>
          <option value="">Все статусы</option>
          <option value="В эксплуатации">В эксплуатации</option>
          <option value="На ремонте">На ремонте</option>
          <option value="Списано">Списано</option>
        </select>
      </div>

      {loading ? (
        <div>Загрузка...</div>
      ) : (
        <table>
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
      )}
    </div>
  );
}