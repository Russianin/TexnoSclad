import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchEquipment, deleteEquipment } from '../api';
import type { Equipment } from '../api';

export default function EquipmentList() {
  const navigate = useNavigate();
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [status, setStatus] = useState('');

  const load = () => {
    setLoading(true);
    fetchEquipment(search, categoryId, status)
      .then(data => { setItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, [search, categoryId, status]);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Удалить оборудование?')) return;
    await deleteEquipment(id);
    load();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Оборудование</h1>
        <button onClick={() => navigate('/equipment/new')} style={{ padding: '10px 16px' }}>
          + Добавить оборудование
        </button>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          placeholder="Поиск по названию или номеру товара"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: 8, flex: 1, minWidth: 200 }}
        />
        <select value={categoryId} onChange={e => setCategoryId(e.target.value)} style={{ padding: 8 }}>
          <option value="">Все категории</option>
          <option value="1">Мониторы</option>
          <option value="2">Ноутбуки</option>
          <option value="3">Периферия</option>
          <option value="4">ПК</option>
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: 8 }}>
          <option value="">Все статусы</option>
          <option value="В эксплуатации">В эксплуатации</option>
          <option value="На ремонте">На ремонте</option>
          <option value="Списано">Списано</option>
        </select>
      </div>

      {loading ? <div>Загрузка...</div> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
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
                <td>
                  <span style={{ cursor: 'pointer', marginRight: 8 }} onClick={() => navigate(`/equipment/${item.id}`)}>👁️</span>
                  <span style={{ cursor: 'pointer', marginRight: 8 }} onClick={() => navigate(`/equipment/${item.id}/edit`)}>✏️</span>
                  <span style={{ cursor: 'pointer' }} onClick={() => handleDelete(item.id)}>🗑️</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}