import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchEquipmentById, deleteEquipment } from '../api';
import type { Equipment } from '../api';

export default function EquipmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchEquipmentById(id).then(data => { setItem(data); setLoading(false); });
    }
  }, [id]);

  const handleDelete = async () => {
    if (!item) return;
    if (!window.confirm(`Удалить "${item.name}"?`)) return;
    await deleteEquipment(item.id);
    navigate('/equipment');
  };

  if (loading) return <div className="loader"><div className="spinner" /> Загрузка...</div>;
  if (!item) return <p className="notFoundText">Не найдено</p>;

  return (
    <div className="grid">
      <div className="panel">
        <div className="header">
          <div className="headerMain">
            <img src="/icons/equipment.png" alt="" className="heroIcon" />
            <div>
              <h1 className="title">{item.name}</h1>
              <div className="inventoryRow">
                <span className="inventory">Инв. № <span>{item.inv_num}</span></span>
              </div>
            </div>
          </div>
        </div>
        <h2 className="sectionTitle">Характеристики</h2>
        <table className="spec">
          <tbody>
            <tr><th>Категория</th><td>{item.category_name}</td></tr>
            <tr><th>Производитель</th><td>{item.manufactured}</td></tr>
            <tr><th>Модель</th><td>{item.model}</td></tr>
            <tr><th>Местоположение</th><td>{item.location_name}</td></tr>
            <tr><th>Статус</th><td>{item.status}</td></tr>
          </tbody>
        </table>
      </div>

      <div>
        <div className="panel">
          <h2 className="sectionTitle">Ответственный сотрудник</h2>
          {item.employee_name ? (
            <div className="employeeCard">
              <span className="employeeAvatar">{item.employee_name[0]}</span>
              <div className="employeeInfo">
                <span className="employeeName">{item.employee_name}</span>
              </div>
            </div>
          ) : (
            <p className="employeeEmpty">Не назначен</p>
          )}
        </div>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => navigate(`/equipment/${item.id}/edit`)}>Редактировать</button>
          <button className="btn btn-outline-danger" onClick={handleDelete}>Удалить</button>
          <button className="btn btn-secondary" onClick={() => navigate('/equipment')}>← Назад к списку</button>
        </div>
      </div>
    </div>
  );
}