import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchEquipmentById, deleteEquipment, Equipment } from '../api';

export default function EquipmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchEquipmentById(id).then(data => {
        setItem(data);
        setLoading(false);
      });
    }
  }, [id]);

  const handleDelete = async () => {
    if (!item) return;
    if (!window.confirm(`Удалить "${item.name}"?`)) return;
    await deleteEquipment(item.id);
    navigate('/equipment');
  };

  if (loading) return <div>Загрузка...</div>;
  if (!item) return <div>Не найдено</div>;

  return (
    <div style={{ maxWidth: 800 }}>
      <h1>{item.name}</h1>
      <p><b>Инв. №:</b> {item.inv_num}</p>
      <p><b>Категория:</b> {item.category_name}</p>
      <p><b>Производитель:</b> {item.manufactured}</p>
      <p><b>Модель:</b> {item.model}</p>
      <p><b>Статус:</b> {item.status}</p>
      <p><b>Ответственный:</b> {item.employee_name || '—'}</p>
      <p><b>Местоположение:</b> {item.location_name}</p>
      <div style={{ marginTop: 16 }}>
        <button onClick={() => navigate(`/equipment/${item.id}/edit`)} style={{ marginRight: 8 }}>
          Редактировать
        </button>
        <button onClick={handleDelete} style={{ color: 'red', marginRight: 8 }}>
          Удалить
        </button>
        <button onClick={() => navigate('/equipment')}>
          ← Назад к списку
        </button>
      </div>
    </div>
  );
}