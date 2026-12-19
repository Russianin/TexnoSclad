import { useEffect, useState } from 'react';
import { fetchCategories, fetchEquipment, Category, Equipment } from '../api';

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchCategories(), fetchEquipment()]).then(([cats, eq]) => {
      setCategories(cats);
      setEquipment(eq);
      setLoading(false);
    });
  }, []);

  const countByCategory = (categoryId: number) =>
    equipment.filter(e => e.categories_id === categoryId).length;

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>Категории</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {categories.map(cat => (
          <div key={cat.id} style={{ background: 'white', padding: 20, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <h3>{cat.name}</h3>
            <p style={{ color: '#6b7c74' }}>Кол-во единиц: {countByCategory(cat.id)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}