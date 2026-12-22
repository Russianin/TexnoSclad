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
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const role = localStorage.getItem('role');
  const isAdmin = role === 'admin';

  const load = () => {
    setLoading(true);
    fetchEquipment(search, categoryId, status)
      .then(data => { setItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, [search, categoryId, status]);
  useEffect(() => { setPage(1); }, [search, categoryId, status]);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Удалить оборудование?')) return;
    await deleteEquipment(id);
    load();
  };

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageItems = items.slice(start, start + PAGE_SIZE);

  return (
    <div>
      <div className="toolbar">
        <div>
          <h1 className="title">Оборудование</h1>
          <p className="subtitle">Всего: {items.length}</p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={() => navigate('/equipment/new')}>
            + Добавить оборудование
          </button>
        )}
      </div>

      <div className="filters">
        <div className="searchBox">
          <input
            className="input"
            placeholder="Поиск по названию или номеру товара"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="select" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
          <option value="">Все категории</option>
          <option value="1">Мониторы</option>
          <option value="2">Ноутбуки</option>
          <option value="3">Периферия</option>
          <option value="4">ПК</option>
        </select>
        <select className="select" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">Все статусы</option>
          <option value="В эксплуатации">В эксплуатации</option>
          <option value="На ремонте">На ремонте</option>
          <option value="Списано">Списано</option>
        </select>
      </div>

      {loading ? (
        <div className="loader"><div className="spinner" /> Загрузка...</div>
      ) : (
        <div className="panel">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Инв. №</th>
                  <th>Название</th>
                  <th>Категория</th>
                  <th>Производитель / Модель</th>
                  <th>Статус</th>
                  <th>Ответственный</th>
                  <th>Местоположение</th>
                  {isAdmin && <th style={{ textAlign: 'right' }}>Действия</th>}
                </tr>
              </thead>
              <tbody>
                {pageItems.map(item => (
                  <tr key={item.id} className="row" onClick={() => navigate(`/equipment/${item.id}`)}>
                    <td><span className="inventory">{item.inv_num}</span></td>
                    <td className="name">{item.name}</td>
                    <td>{item.category_name}</td>
                    <td className="vendor">{item.manufactured} / {item.model}</td>
                    <td>{item.status}</td>
                    <td>{item.employee_name || '—'}</td>
                    <td>{item.location_name}</td>
                    {isAdmin && (
                      <td className="actionsCol" onClick={e => e.stopPropagation()}>
                        <button className="iconBtn" onClick={() => navigate(`/equipment/${item.id}`)}>
                          <img src="/icons/eye.png" alt="Просмотр" className="action-icon" />
                        </button>
                        <button className="iconBtn" onClick={() => navigate(`/equipment/${item.id}/edit`)}>
                          <img src="/icons/edit.png" alt="Редактировать" className="action-icon" />
                        </button>
                        <button className="iconBtn iconBtnDanger" onClick={() => handleDelete(item.id)}>
                          <img src="/icons/delete.png" alt="Удалить" className="action-icon" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="listFooter">
            <div className="pagination">
              <button
                className="btn btn-secondary btn-sm"
                disabled={page === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button
                  key={n}
                  className={`btn btn-sm ${n === page ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}
              <button
                className="btn btn-secondary btn-sm"
                disabled={page === totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              >
                →
              </button>
            </div>
            <div className="range">
              Показано {start + 1}–{Math.min(start + PAGE_SIZE, items.length)} из {items.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}