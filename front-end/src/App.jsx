import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import CaseStatus from './pages/CaseStatus';
import ListCases from './pages/ListCases';
import Clients from './pages/Clients';
import ContactUs from './pages/ContactUs';
import UserManagement from './pages/UserManagement';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/case-status" element={<CaseStatus />} />
          <Route path="/cases" element={<ListCases />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/contact" element={<ContactUs />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
