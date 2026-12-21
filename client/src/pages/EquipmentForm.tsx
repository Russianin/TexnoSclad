import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  fetchEquipmentById, createEquipment, updateEquipment,
  fetchCategories, fetchEmployees, fetchLocations,
} from '../api';
import type { Category, Employee, Location } from '../api';

export default function EquipmentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [name, setName] = useState('');
  const [invNum, setInvNum] = useState('');
  const [categoriesId, setCategoriesId] = useState('');
  const [status, setStatus] = useState('В эксплуатации');
  const [manufactured, setManufactured] = useState('');
  const [model, setModel] = useState('');
  const [employeesId, setEmployeesId] = useState('');
  const [locationsId, setLocationsId] = useState('');
  const [error, setError] = useState('');

  const [categories, setCategories] = useState<Category[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
    fetchEmployees().then(setEmployees).catch(() => {});
    fetchLocations().then(setLocations).catch(() => {});

    if (id) {
      fetchEquipmentById(id).then(eq => {
        setName(eq.name);
        setInvNum(eq.inv_num);
        setCategoriesId(eq.categories_id ? String(eq.categories_id) : '');
        setStatus(eq.status || 'В эксплуатации');
        setManufactured(eq.manufactured || '');
        setModel(eq.model || '');
        setEmployeesId(eq.employees_id ? String(eq.employees_id) : '');
        setLocationsId(eq.locations_id ? String(eq.locations_id) : '');
      }).catch(() => setError('Оборудование не найдено'));
    }
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !invNum.trim()) {
      setError('Поля "Название" и "Инвентарный номер" обязательны');
      return;
    }
    const payload = {
      name: name.trim(),
      inv_num: invNum.trim(),
      categories_id: categoriesId ? Number(categoriesId) : null,
      status,
      manufactured: manufactured.trim() || null,
      model: model.trim() || null,
      employees_id: employeesId ? Number(employeesId) : null,
      locations_id: locationsId ? Number(locationsId) : null,
    };
    try {
      if (isEdit && id) await updateEquipment(id, payload);
      else await createEquipment(payload);
      navigate('/equipment');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при сохранении');
    }
  };

  return (
    <div className="section">
      <div className="header">
        <div>
          <h1 className="title">{isEdit ? 'Редактирование оборудования' : 'Добавление оборудования'}</h1>
          <p className="subtitle">Поля, отмеченные *, обязательны для заполнения.</p>
        </div>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/equipment')}>К списку</button>
      </div>

      <div className="panel">
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="fields">
            <div className="field">
              <label className="label">Название <span className="required-mark">*</span></label>
              <input className="input" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="field">
              <label className="label">Инвентарный номер <span className="required-mark">*</span></label>
              <input className="input" value={invNum} onChange={e => setInvNum(e.target.value)} required />
            </div>
            <div className="field">
              <label className="label">Категория</label>
              <select className="select" value={categoriesId} onChange={e => setCategoriesId(e.target.value)}>
                <option value="">Не выбрана</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Статус</label>
              <select className="select" value={status} onChange={e => setStatus(e.target.value)}>
                <option value="В эксплуатации">В эксплуатации</option>
                <option value="На ремонте">На ремонте</option>
                <option value="Списано">Списано</option>
              </select>
            </div>
            <div className="field">
              <label className="label">Производитель</label>
              <input className="input" value={manufactured} onChange={e => setManufactured(e.target.value)} />
            </div>
            <div className="field">
              <label className="label">Модель</label>
              <input className="input" value={model} onChange={e => setModel(e.target.value)} />
            </div>
            <div className="field">
              <label className="label">Ответственный сотрудник</label>
              <select className="select" value={employeesId} onChange={e => setEmployeesId(e.target.value)}>
                <option value="">Не выбран</option>
                {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.full_name}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Местоположение</label>
              <select className="select" value={locationsId} onChange={e => setLocationsId(e.target.value)}>
                <option value="">Не выбрано</option>
                {locations.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
              </select>
            </div>
          </div>
          <div className="actions">
            <button className="btn btn-primary" type="submit">Сохранить</button>
            <button className="btn btn-secondary" type="button" onClick={() => navigate('/equipment')}>Отмена</button>
          </div>
        </form>
      </div>
    </div>
  );
}