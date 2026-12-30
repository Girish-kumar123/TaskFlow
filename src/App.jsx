
import { useState, useEffect } from 'react';
import './App.css';
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [success, setSuccess] = useState("");

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const API_URL = "http://127.0.0.1:8000/api/tasks/";
  useEffect(() => {
  axios.get(API_URL)
    .then((response) => {
      setTasks(response.data);
    })
    .catch((error) => {
      console.error("API Error:", error);
      setError("Failed to load tasks. Please try again.");
    })
    .finally(() => {
      setLoading(false);
    });
    }, []);
    const showSuccess = (message) => {
      setSuccess(message);
      setTimeout(() => {
        setSuccess("");
      }, 3000);
    };
    const showError = (message) => {
      setError(message);
      setTimeout(() =>{
        setError("");
      }, 3000);
    };

  function addTask(e) {
    e.preventDefault();

    axios.post(API_URL, {
  title: title,
  description: description,
  deadline: deadline || null,
  status: "Pending"
})
.then((response) => {
  setError("");
  setTasks((prevTasks) => [...prevTasks, response.data]);
  setSuccess("");
  showSuccess("Task added successfully!");
  setTitle('');
  setDescription('');
  setDeadline('');
  setShowForm(false);
})
.catch((error) => {
  console.error("Add Task Error:", error);
  setSuccess("");
  showError("Failed to add task. Please try again.");
});
  }

  function deleteTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }
    axios.delete(`${API_URL}${id}/`)
        .then(() => {
            setError("");
            setTasks(prevTasks =>
                prevTasks.filter(task => task.id !== id)
            );
            showSuccess("Task deleted successfully!");

        })
        .catch(error => {
            console.error("Delete Task Error:", error);
            setSuccess("");
            showError("Failed to delete task. Please try again.");
        });
  }
  
  function editTask(task) {
    setEditId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setDeadline(task.deadline);
    setShowForm(true);
  }

  
function updateTask(e) {
  e.preventDefault();

  axios.patch(`${API_URL}${editId}/`, {
    title: title,
    description: description,
    deadline: deadline || null
  })
  .then((response) => {
    setError("");
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === editId ? response.data : task
      )
    );
    showSuccess("Task updated successfully!");
    setEditId(null);
    setTitle('');
    setDescription('');
    setDeadline('');
    setShowForm(false);
  })
  .catch(error => {
    console.error("Update Task Error:", error);
    setSuccess("");
    showError("Failed to update task. Please try again.");
  });
}


function updateStatus(id, newStatus) {
  axios.patch(`${API_URL}${id}/`, {
    status: newStatus
  })
  .then((response) => {
    setError("");
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? response.data : task
      )
    );
    showSuccess("Task status updated successfully!");
  })
  .catch(error => {
    console.error("Update Status Error:", error);
    showError("Failed to update status. Please try again.");
  });
}


  const filteredTasks = tasks.filter((task)=> {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });
  return (
    <div className="app">

      <header className="header">
        <div className="logo">TaskFlow</div>
        <p>Personal Task Manager</p>
      </header>

      <main className="container">

        <div className="welcome">
          <h1>Welcome Back! 👋</h1>
          <p>Manage your tasks and stay productive.</p>
        </div>

        <div className="stats">

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h2>{tasks.filter(task => task.status === 'Pending').length}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed Tasks</h3>
            <h2>{tasks.filter(task => task.status === 'Completed').length}</h2>
          </div>

        </div>

        <div className="task-section">

          <h2>My Tasks</h2>

          <button
            className="add-btn"
            onClick={() => setShowForm(!showForm)}
          >
            + Add New Task
          </button>

          {showForm && (
            <form className="task-form" onSubmit={editId !== null ? updateTask : addTask}>

              <label>Task Title</label>
              <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Enter task description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                required 
              />

              <label>Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={e => setDeadline(e.target.value)}
              />

              <button type="submit" className="add-btn">
                {editId !== null ? 'Save Changes' : 'Save Task'}
              </button>

              <button type="button" className="cancle-btn" onClick={() =>
                { setShowForm(false);
                  setEditId(null);
                  setTitle('');
                  setDescription('');
                  setDeadline('');
                } }
                >
                Cancle 
                </button>

            </form>
          )}
          <div className="filter-section">
  <input
    type="text"
    placeholder="Search tasks..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
  >
    <option value="All">All Tasks</option>
    <option value="Pending">Pending</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
  </select>
</div>

          <div className="task-list">
            { loading && ( <p className="loading-message">Loading tasks... </p> )}
            {success && <p className="success-message">{success}</p> }
            {error && <p className="error-message">{error}</p> }
            {!loading && tasks.length === 0 && (
              <p className="empty-message">
                No tasks yet. Add your first task!
              </p>
            )}

            {filteredTasks.map(task => (
              <div className="task-card" key={task.id}>

                <h3>{task.title}</h3>

                <p>{task.description}</p>

                <p>Deadline: {task.deadline || 'Not set'}</p>

                <select
                  value={task.status}
                  onChange={e => updateStatus(task.id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>

                  </select>
                  
                <button className="add-btn" onClick={() => editTask(task)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>

              </div>
            ))}

          </div>

        </div>

      </main>

    </div>
  );
}

export default App;
