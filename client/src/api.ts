const API_URL = 'http://localhost:3000/api';

export interface Equipment {
  id: number;
  inv_num: string;
  name: string;
  manufactured: string | null;
  model: string | null;
  status: string;
  created_at: string;
  category_name: string | null;
  employee_name: string | null;
  location_name: string | null;
  categories_id?: number | null;
  employees_id?: number | null;
  locations_id?: number | null;
}

export interface Category { id: number; name: string; }
export interface Employee { id: number; full_name: string; department: string; }
export interface Location { id: number; name: string; }

export async function fetchEquipment(
  search = '', category_id = '', status = ''
): Promise<Equipment[]> {
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (category_id) params.append('category_id', category_id);
  if (status) params.append('status', status);
  const res = await fetch(`${API_URL}/equipment?${params.toString()}`);
  if (!res.ok) throw new Error('Ошибка загрузки');
  return res.json();
}

export async function fetchEquipmentById(id: string): Promise<Equipment> {
  const res = await fetch(`${API_URL}/equipment/${id}`);
  if (!res.ok) throw new Error('Оборудование не найдено');
  return res.json();
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${API_URL}/categories`);
  return res.json();
}

export async function fetchEmployees(): Promise<Employee[]> {
  const res = await fetch(`${API_URL}/employees`);
  return res.json();
}

export async function fetchLocations(): Promise<Location[]> {
  const res = await fetch(`${API_URL}/locations`);
  return res.json();
}

export async function createEquipment(data: Partial<Equipment>): Promise<Equipment> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/equipment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Ошибка создания');
  }
  return res.json();
}

export async function updateEquipment(id: string, data: Partial<Equipment>): Promise<Equipment> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/equipment/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Ошибка обновления');
  }
  return res.json();
}

export async function deleteEquipment(id: number): Promise<void> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/equipment/${id}`, {
    method: 'DELETE',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error('Ошибка удаления');
}

export interface Category {
  id: number;
  name: string;
  count?: number;
}

export interface Employee {
  id: number;
  full_name: string;
  department: string;
  count?: number;
}