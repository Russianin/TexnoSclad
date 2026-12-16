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
}

export async function fetchEquipment(
  search = '',
  category_id = '',
  status = ''
): Promise<Equipment[]> {
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (category_id) params.append('category_id', category_id);
  if (status) params.append('status', status);

  const res = await fetch(`${API_URL}/equipment?${params.toString()}`);
  if (!res.ok) throw new Error('Ошибка загрузки');
  return res.json();
}