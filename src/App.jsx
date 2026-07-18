import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import StudentsPage from './pages/StudentsPage';
import AddEditStudentPage from './pages/AddEditStudentPage';
import { StudentProvider } from './context/StudentContext';

function App() {
  return (
    <StudentProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/new" element={<AddEditStudentPage />} />
          <Route path="/students/:id/edit" element={<AddEditStudentPage />} />
        </Routes>
      </Layout>
    </StudentProvider>
  );
}

export default App;
