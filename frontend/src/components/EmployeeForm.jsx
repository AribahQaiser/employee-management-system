import { useState, useEffect } from 'react';

function EmployeeForm({ onSubmit, onCancel, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    salary: '',
    joinDate: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        role: initialData.role || '',
        department: initialData.department || '',
        salary: initialData.salary || '',
        joinDate: initialData.joinDate
          ? new Date(initialData.joinDate).toISOString().split('T')[0]
          : ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.role.trim()) {
      newErrors.role = 'Role is required';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData.salary) {
      newErrors.salary = 'Salary is required';
    } else if (isNaN(formData.salary) || Number(formData.salary) < 0) {
      newErrors.salary = 'Enter a valid salary';
    }

    if (!formData.joinDate) {
      newErrors.joinDate = 'Join date is required';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      ...formData,
      salary: Number(formData.salary)
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>

      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? 'error-input' : ''}
          placeholder="e.g. John Smith"
        />
        {errors.name && <p className="error-text">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? 'error-input' : ''}
          placeholder="e.g. john@company.com"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Job Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className={errors.role ? 'error-input' : ''}
            placeholder="e.g. Developer"
          />
          {errors.role && <p className="error-text">{errors.role}</p>}
        </div>

        <div className="form-group">
          <label>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={errors.department ? 'error-input' : ''}
          >
            <option value="">Select...</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Operations">Operations</option>
            <option value="Design">Design</option>
          </select>
          {errors.department && <p className="error-text">{errors.department}</p>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Salary ($/year)</label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            className={errors.salary ? 'error-input' : ''}
            placeholder="e.g. 75000"
            min="0"
          />
          {errors.salary && <p className="error-text">{errors.salary}</p>}
        </div>

        <div className="form-group">
          <label>Join Date</label>
          <input
            type="date"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            className={errors.joinDate ? 'error-input' : ''}
          />
          {errors.joinDate && <p className="error-text">{errors.joinDate}</p>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {initialData ? 'Update Employee' : 'Add Employee'}
        </button>
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>

    </form>
  );
}

export default EmployeeForm;