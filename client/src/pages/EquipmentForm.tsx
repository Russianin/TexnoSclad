import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  fetchEquipmentById, createEquipment, updateEquipment,
  fetchCategories, fetchEmployees, fetchLocations,
  Category, Employee, Location
} from '../api';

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
    fetchCategories().then(setCategories);
    fetchEmployees().then(setEmployees);
    fetchLocations().then(setLocations);

    if (id) {
      fetchEquipmentById(id).then(eq => {
        setName(eq.name);
        setInvNum(eq.inv_num);
        setCategoriesId(eq.categories_id ? String(eq.categories_id) : '');
        setStatus(eq.status);
        setManufactured(eq.manufactured || '');
        setModel(eq.model || '');
        setEmployeesId(eq.employees_id ? String(eq.employees_id) : '');
        setLocationsId(eq.locations_id ? String(eq.locations_id) : '');
      });
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const payload = {
      name,
      inv_num: invNum,
      categories_id: categoriesId ? Number(categoriesId) : null,
      status,
      manufactured: manufactured || null,
      model: model || null,
      employees_id: employeesId ? Number(employeesId) : null,
      locations_id: locationsId ? Number(locationsId) : null,
    };
    try {
      if (isEdit && id) {
        await updateEquipment(id, payload);
      } else {
        await createEquipment(payload);
      }
      navigate('/equipment');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1>{isEdit ? 'Редактирование оборудования' : 'Добавление оборудования'}</h1>
      {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Название *</label>
          <input value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: 8 }} />
        </div>
        <div>
          <label>Инвентарный номер *</label>
          <input value={invNum} onChange={e => setInvNum(e.target.value)} required style={{ width: '100%', padding: 8 }} />
        </div>
        <div>
          <label>Категория</label>
          <select value={categoriesId} onChange={e => setCategoriesId(e.target.value)} style={{ width: '100%', padding: 8 }}>
            <option value="">Не выбрана</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label>Статус</label>
          <select value={status} onChange={e => setStatus(e.target.value)} style={{ width: '100%', padding: 8 }}>
            <option value="В эксплуатации">В эксплуатации</option>
            <option value="На ремонте">На ремонте</option>
            <option value="Списано">Списано</option>
          </select>
        </div>
        <div>
          <label>Производитель</label>
          <input value={manufactured} onChange={e => setManufactured(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <div>
          <label>Модель</label>
          <input value={model} onChange={e => setModel(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <div>
          <label>Ответственный сотрудник</label>
          <select value={employeesId} onChange={e => setEmployeesId(e.target.value)} style={{ width: '100%', padding: 8 }}>
            <option value="">Не выбран</option>
            {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.full_name}</option>)}
          </select>
        </div>
        <div>
          <label>Местоположение</label>
          <select value={locationsId} onChange={e => setLocationsId(e.target.value)} style={{ width: '100%', padding: 8 }}>
            <option value="">Не выбрано</option>
            {locations.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
          </select>
        </div>
        <div style={{ marginTop: 16 }}>
          <button type="submit" style={{ padding: '8px 16px', marginRight: 8 }}>
            Сохранить
          </button>
          <button type="button" onClick={() => navigate('/equipment')} style={{ padding: '8px 16px' }}>
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}