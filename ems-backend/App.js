import React, { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/employees")
      .then(res => res.json())
      .then(data => setEmployees(data));
  }, []);

  const addEmployee = () => {
    fetch("http://localhost:5000/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, role })
    }).then(() => {
      window.location.reload();
    });
  };

  const deleteEmployee = (id) => {
    fetch(`http://localhost:5000/employees/${id}`, {
      method: "DELETE"
    }).then(() => {
      window.location.reload();
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Employee Management System</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Role"
        value={role}
        onChange={e => setRole(e.target.value)}
      />

      <button onClick={addEmployee}>Add</button>

      <ul>
        {employees.map(emp => (
          <li key={emp._id}>
            {emp.name} - {emp.role}
            <button onClick={() => deleteEmployee(emp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;