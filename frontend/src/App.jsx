
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tickets";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Hardware",
    priority: "Medium",
  });

  const fetchTickets = async () => {
    try {
      const response = await axios.get(API);
      setTickets(response.data.tickets);
    } catch (err) {
      setError("Unable to load tickets. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post(API, formData);

      setFormData({
        title: "",
        description: "",
        category: "Hardware",
        priority: "Medium",
      });

      setShowForm(false);
      fetchTickets();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create ticket."
      );
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`${API}/${id}`, {
        status: newStatus,
      });
      fetchTickets();
    } catch (err) {
      setError("Unable to update ticket status.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchTickets();
    } catch (err) {
      setError("Unable to delete ticket.");
    }
  };


  const open = tickets.filter((t) => t.status === "Open").length;
  const progress = tickets.filter((t) => t.status === "In Progress").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎫 HelpDesk Pro</h2>
        <p className="menu-title">MENU</p>
        <div className="menu-item active">📊 Dashboard</div>
        <div className="menu-item">🎟️ Tickets</div>
        <div className="menu-item">⚙️ Settings</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>Dashboard</h2>
          <span>IT Support Management</span>
        </header>

        <section className="welcome">
          <h1>Welcome to HelpDesk Pro 👋</h1>
          <p>Manage and track all your IT support tickets in one place.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Total Tickets</p>
            <h2>{tickets.length}</h2>
          </div>
          <div className="stat-card">
            <p>Open Tickets</p>
            <h2>{open}</h2>
          </div>
          <div className="stat-card">
            <p>In Progress</p>
            <h2>{progress}</h2>
          </div>
          <div className="stat-card">
            <p>Resolved</p>
            <h2>{resolved}</h2>
          </div>
        </section>

        <section className="ticket-section">
          <div className="ticket-heading">
            <h2>Recent Tickets</h2>
            <button onClick={() => setShowForm(!showForm)}>
              {showForm ? "Close Form" : "+ Create Ticket"}
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}

          {showForm && (
            <form className="ticket-form" onSubmit={handleSubmit}>
              <label>Ticket Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter ticket title"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the issue"
                required
              />

              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Hardware</option>
                <option>Software</option>
                <option>Network</option>
                <option>Other</option>
              </select>

              <label>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <button type="submit">Submit Ticket</button>
            </form>
          )}

          {loading ? (
            <p>Loading tickets...</p>
          ) : tickets.length === 0 ? (
            <p>No tickets found. Create your first ticket!</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket._id}>
                      <td>{ticket.title}</td>
                      <td>{ticket.category}</td>
                      <td>{ticket.priority}</td>

<td>
  <select
    value={ticket.status}
    onChange={(e) =>
      handleStatusChange(ticket._id, e.target.value)
    }
  >
    <option>Open</option>
    <option>In Progress</option>
    <option>Resolved</option>
  </select>
</td>

<td>
  <button
    className="delete-btn"
    onClick={() => handleDelete(ticket._id)}
  >
    Delete
  </button>
</td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
