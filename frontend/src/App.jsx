

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tickets";

const initialForm = {
  title: "",
  description: "",
  category: "Hardware",
  priority: "Medium",
};

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("helpdesk-theme") || "light"
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [formData, setFormData] = useState(initialForm);

  const fetchTickets = async () => {
    try {
      setError("");
      const response = await axios.get(API);
      setTickets(response.data.tickets || []);
    } catch (err) {
      setError("Unable to load tickets. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("helpdesk-theme", theme);
  }, [theme]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      await axios.post(API, formData);
      setFormData(initialForm);
      setShowForm(false);
      setSuccess("Ticket created successfully!");
      await fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create ticket.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError("");
    setSuccess("");

    try {
      await axios.put(`${API}/${id}`, { status: newStatus });
      setSuccess("Ticket status updated!");
      await fetchTickets();
    } catch (err) {
      setError("Unable to update ticket status.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await axios.delete(`${API}/${id}`);
      setSuccess("Ticket deleted successfully!");
      await fetchTickets();
    } catch (err) {
      setError("Unable to delete ticket.");
    }
  };

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.title.toLowerCase().includes(search.toLowerCase()) ||
        ticket.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || ticket.category === categoryFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority
      );
    });
  }, [tickets, search, statusFilter, categoryFilter, priorityFilter]);

  const open = tickets.filter((t) => t.status === "Open").length;
  const progress = tickets.filter((t) => t.status === "In Progress").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;
  const highPriority = tickets.filter((t) => t.priority === "High").length;

  return (
    <div className="app" data-theme={theme}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">H</div>
          <div>
            <h2>HelpDesk Pro</h2>
            <span>IT SUPPORT CENTER</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span>▦</span> Dashboard
          </div>
          <div className="nav-item">
            <span>▤</span> All Tickets
          </div>
        </nav>

        <div className="sidebar-label">MANAGEMENT</div>

        <div className="nav-item">
          <span>⚙</span> Settings
        </div>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">?</div>
            <strong>Need help?</strong>
            <p>Manage your IT support requests here.</p>
          </div>

          <div className="profile">
            <div className="avatar">IT</div>
            <div>
              <strong>IT Administrator</strong>
              <span>Support Team</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h2>Dashboard Overview</h2>
          </div>

          <div className="topbar-actions">
            <button
              className="theme-toggle"
              onClick={() =>
                setTheme(theme === "light" ? "dark" : "light")
              }
              title="Switch theme"
            >
              {theme === "light" ? "☾ Dark mode" : "☀ Light mode"}
            </button>

            <div className="top-avatar">IT</div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="welcome-tag">YOUR SUPPORT WORKSPACE</p>
            <h1>Welcome back! 👋</h1>
            <p>Here's what's happening with your IT support tickets.</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setShowForm(!showForm);
              setError("");
              setSuccess("");
            }}
          >
            {showForm ? "✕ Close form" : "+ Create new ticket"}
          </button>
        </section>

        {error && <div className="alert error-alert">{error}</div>}
        {success && <div className="alert success-alert">{success}</div>}

        <section className="stats">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tickets</span>
              <div className="stat-icon blue">▤</div>
            </div>
            <h2>{tickets.length}</h2>
            <p>All support requests</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Open Tickets</span>
              <div className="stat-icon orange">◷</div>
            </div>
            <h2>{open}</h2>
            <p>Waiting for attention</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>In Progress</span>
              <div className="stat-icon purple">↻</div>
            </div>
            <h2>{progress}</h2>
            <p>Currently being handled</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Resolved</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{resolved}</h2>
            <p>Successfully completed</p>
          </div>
        </section>

        <section className="priority-banner">
          <div>
            <span className="priority-dot"></span>
            <strong>{highPriority} high-priority tickets</strong>
            <span> need attention from the support team.</span>
          </div>
        </section>

        {showForm && (
          <section className="form-panel">
            <div className="section-heading">
              <div>
                <h2>Create a new ticket</h2>
                <p>Provide the details of your IT issue.</p>
              </div>
            </div>

            <form className="ticket-form" onSubmit={handleSubmit}>
              <label>Ticket title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Laptop not starting"
                minLength="3"
                maxLength="100"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your issue in detail..."
                minLength="10"
                maxLength="2000"
                required
              />

              <div className="form-row">
                <div>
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
                </div>

                <div>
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
                </div>
              </div>

              <button className="primary-btn" type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Submit ticket"}
              </button>
            </form>
          </section>
        )}

        <section className="ticket-section">
          <div className="section-heading">
            <div>
              <h2>Recent Tickets</h2>
              <p>View, search and manage your support requests.</p>
            </div>
            <span className="ticket-count">
              {filteredTickets.length} tickets
            </span>
          </div>

          <div className="filters">
            <input
              className="search-input"
              type="search"
              placeholder="⌕ Search tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All statuses</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All categories</option>
              <option>Hardware</option>
              <option>Software</option>
              <option>Network</option>
              <option>Other</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All priorities</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading tickets...</div>
          ) : filteredTickets.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <h3>No tickets found</h3>
              <p>Try changing your filters or create a new ticket.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>TICKET</th>
                    <th>CATEGORY</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTickets.map((ticket) => (
                    <tr key={ticket._id}>
                      <td>
                        <strong className="ticket-title">
                          {ticket.title}
                        </strong>
                        <span className="ticket-description">
                          {ticket.description}
                        </span>
                      </td>

                      <td>
                        <span className="category-text">
                          {ticket.category}
                        </span>
                      </td>

                      <td>
                        <span className={`badge priority-${ticket.priority.toLowerCase()}`}>
                          {ticket.priority}
                        </span>
                      </td>

                      <td>
                        <select
                          className={`status-select status-${ticket.status.toLowerCase().replace(" ", "-")}`}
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

        <footer className="footer">
          HelpDesk Pro · IT Support Management System
        </footer>
      </main>
    </div>
  );
}

export default App;
