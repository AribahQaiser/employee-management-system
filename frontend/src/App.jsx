import { useState, useEffect } from 'react';
import axios from 'axios';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import './App.css';

const API_URL = 'http://localhost:5000/api/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    const results = employees.filter(emp =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEmployees(results);
  }, [searchTerm, employees]);

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEmployees(response.data);
    } catch (error) {
      showAlert('Failed to load employees. Is your backend running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingEmployee) {
        await axios.put(`${API_URL}/${editingEmployee._id}`, formData);
        showAlert('Employee updated successfully!', 'success');
      } else {
        await axios.post(API_URL, formData);
        showAlert('Employee added successfully!', 'success');
      }
      fetchEmployees();
      closeModal();
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong';
      showAlert(message, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      showAlert('Employee deleted.', 'success');
      fetchEmployees();
    } catch (error) {
      showAlert('Failed to delete employee.', 'error');
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingEmployee(null);
  };

  const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
  const avgSalary = employees.length > 0 ? Math.round(totalSalary / employees.length) : 0;
  const departments = [...new Set(employees.map(emp => emp.department))].length;

  return (
    <div className="app">

      <nav className="navbar">
        <h1>👥 Employee Management System</h1>
        <button onClick={() => setShowModal(true)}>+ Add Employee</button>
      </nav>

      <div className="container">

        {alert && (
          <div className={`alert alert-${alert.type}`}>
            {alert.message}
          </div>
        )}

        <div className="stats-bar">
          <div className="stat">
            <h3>{employees.length}</h3>
            <p>Total Employees</p>
          </div>
          <div className="stat">
            <h3>{departments}</h3>
            <p>Departments</p>
          </div>
          <div className="stat">
            <h3>${avgSalary.toLocaleString()}</h3>
            <p>Avg. Salary</p>
          </div>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search by name, role, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <EmployeeList
          employees={filteredEmployees}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={(e) => {
          if (e.target.className === 'modal-overlay') closeModal();
        }}>
          <div className="modal">
            <h2>{editingEmployee ? '✏️ Edit Employee' : '➕ Add New Employee'}</h2>
            <EmployeeForm
              onSubmit={handleSubmit}
              onCancel={closeModal}
              initialData={editingEmployee}
            />
          </div>
        </div>
      )}

    </div>
  );
}

export default App;