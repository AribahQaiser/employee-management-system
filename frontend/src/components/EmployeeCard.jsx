function EmployeeCard({ employee, onEdit, onDelete }) {
  const initials = employee.name.charAt(0).toUpperCase();

  const formattedSalary = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(employee.salary);

  const joinDate = new Date(employee.joinDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="card">
      <div className="card-avatar">{initials}</div>
      <h3>{employee.name}</h3>
      <p className="role">{employee.role}</p>

      <div className="info-row">
        <span>📧 {employee.email}</span>
      </div>
      <div className="info-row">
        <span>🏢 {employee.department}</span>
        <span>📅 {joinDate}</span>
      </div>

      <p className="salary">{formattedSalary}/yr</p>

      <div className="card-actions">
        <button className="btn-edit" onClick={() => onEdit(employee)}>
          ✏️ Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(employee._id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default EmployeeCard;