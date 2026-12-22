import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import EquipmentList from './pages/EquipmentList';
import EquipmentDetail from './pages/EquipmentDetail';
import EquipmentForm from './pages/EquipmentForm';
import Categories from './pages/Categories';
import Employees from './pages/Employees';
import Login from './pages/Login';


import './index.css';
import './pages/categories.css';
import './pages/employees.css';
import './pages/equipmentDetail.css';
import './pages/equipmentForm.css';
import './pages/equipmentList.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/equipment" replace />} />
        <Route path="/equipment" element={<EquipmentList />} />
        <Route path="/equipment/new" element={<EquipmentForm />} />
        <Route path="/equipment/:id" element={<EquipmentDetail />} />
        <Route path="/equipment/:id/edit" element={<EquipmentForm />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/employees" element={<Employees />} />
      </Routes>
    </Layout>
  );
}

export default App;