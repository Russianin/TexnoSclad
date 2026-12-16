import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import EquipmentList from './pages/EquipmentList';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/equipment" replace />} />
        <Route path="/equipment" element={<EquipmentList />} />
        <Route path="/categories" element={<div>Страница категорий (в разработке)</div>} />
        <Route path="/employees" element={<div>Страница сотрудников (в разработке)</div>} />
      </Routes>
    </Layout>
  );
}

export default App;