
import { useState, useEffect } from "react";
import axios from "axios";
import {
  LayoutDashboard, Users, UserPlus, GraduationCap,
  Search, Bell, Settings, Menu, Trash2, Pencil, X
} from "lucide-react";
import "./App.css";

const API_URL = "https://student-management-system-2kjf.onrender.com/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    year: ""
  });

  // Fetch students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setStudents(response.data.students || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load students. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  // Input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Open add form
  const openAddForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      department: "",
      year: ""
    });
    setShowForm(true);
  };

  // Open edit form
  const editStudent = (student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year
    });
    setShowForm(true);
  };

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId !== null) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        alert("Student updated successfully!");
      } else {
        await axios.post(API_URL, formData);
        alert("Student added successfully!");
      }

      setFormData({
        name: "",
        email: "",
        department: "",
        year: ""
      });

      setEditingId(null);
      setShowForm(false);
      await fetchStudents();

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Operation failed!");
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Student deleted successfully!");
      await fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Unable to delete student.");
    }
  };

  // Cancel form
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      department: "",
      year: ""
    });
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          <GraduationCap size={30} /> StudentHub
        </h2>

        <p className="menu-title">MENU</p>

        <nav>
          <a className="nav-link active">
            <LayoutDashboard size={20} /> Dashboard
          </a>

          <a className="nav-link">
            <Users size={20} /> Students
          </a>

          <a className="nav-link" onClick={openAddForm}>
            <UserPlus size={20} /> Add Student
          </a>

          <a className="nav-link">
            <Settings size={20} /> Settings
          </a>
        </nav>

        <div className="sidebar-footer">
          <p>Student Management System</p>
          <small>Version 1.0.0</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <button className="menu-button">
            <Menu />
          </button>

          <h3>Dashboard</h3>

          <div className="profile">
            <Bell size={21} />
            <span>Admin</span>
          </div>
        </header>

        {/* Welcome */}
        <section className="welcome-section">
          <h1>Welcome Back, Admin!</h1>
          <p>Here's what's happening with your students today.</p>
        </section>

        {/* Statistics */}
        <section className="stats-container">

          <div className="stat-card">
            <div className="stat-icon purple">
              <Users />
            </div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <GraduationCap />
            </div>
            <p>Departments</p>
            <h2>
              {new Set(students.map(s => s.department)).size}
            </h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <UserPlus />
            </div>
            <p>New Registrations</p>
            <h2>{students.length}</h2>
          </div>

        </section>

        {/* Student Records */}
        <section className="students-section">

          <div className="section-heading">
            <div>
              <h2>Student Records</h2>
              <p>Manage and view student information</p>
            </div>

            <button className="add-button" onClick={openAddForm}>
              + Add Student
            </button>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <form className="student-form" onSubmit={handleSubmit}>

              <h2>
                {editingId !== null
                  ? "Edit Student"
                  : "Register New Student"}
              </h2>

              <input
                name="name"
                placeholder="Student Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                required
              />

              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
              >
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>

              <div className="form-buttons">
                <button type="submit" className="add-button">
                  {editingId !== null
                    ? "Update Student"
                    : "Save Student"}
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeForm}
                >
                  <X size={16} /> Cancel
                </button>
              </div>

            </form>
          )}

          {/* Search */}
          <div className="search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search students by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Table */}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>

                    <td>
                      <button
                        className="edit-button"
                        onClick={() => editStudent(student)}
                        title="Edit Student"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => deleteStudent(student.id)}
                        title="Delete Student"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {loading && (
              <p className="empty-message">Loading students...</p>
            )}

            {!loading && error && (
              <p className="empty-message">{error}</p>
            )}

            {!loading && !error && filteredStudents.length === 0 && (
              <p className="empty-message">No students found.</p>
            )}

          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
