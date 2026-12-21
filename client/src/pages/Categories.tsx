import { useEffect, useState } from 'react';
import { fetchCategories, fetchEquipment } from '../api';
import type { Category, Equipment } from '../api';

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

  const countByCategory = (id: number) => equipment.filter(e => e.categories_id === id).length;

  if (loading) return <div className="loader"><div className="spinner" /> Загрузка...</div>;

  return (
    <div>
      <div className="header">
        <h1 className="pageTitle">Категории</h1>
        <p className="subtitle">Всего: {categories.length}</p>
      </div>
      <div className="cardGrid">
        {categories.map(cat => (
          <div key={cat.id} className="card">
            <span className="icon">📦</span>
            <span className="cardName">{cat.name}</span>
            <span className="cardCount">кол-во единиц: {countByCategory(cat.id)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}