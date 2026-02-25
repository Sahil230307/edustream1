import { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard({ webinars, setWebinars }) {

  const [search, setSearch] = useState("");

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this webinar?");
    if (confirmDelete) {
      const updated = webinars.filter((webinar) => webinar.id !== id);
      setWebinars(updated);
    }
  };

  const filteredWebinars = webinars.filter((webinar) =>
    webinar.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "60px" }}>

      <h2 style={{ marginBottom: "30px" }}>
        Admin Dashboard
      </h2>

      {/* Create Section */}
      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        marginBottom: "40px",
        maxWidth: "500px"
      }}>
        <h3>Create New Webinar</h3>
        <p style={{ margin: "10px 0 20px 0" }}>
          Add new webinars to the platform.
        </p>

        <Link to="/admin/create">
          <button style={{
            background: "#4f46e5",
            color: "white",
            padding: "10px 18px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer"
          }}>
            + Create Webinar
          </button>
        </Link>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "25px" }}>
        <input
          type="text"
          placeholder="Search webinar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />
      </div>

      {/* Webinar List */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px"
      }}>

        {filteredWebinars.length > 0 ? (
          filteredWebinars.map((webinar) => (
            <div key={webinar.id} style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.05)"
            }}>
              <h3>{webinar.title}</h3>
              <p><strong>Date:</strong> {webinar.date}</p>
              <p style={{ margin: "10px 0" }}>
                {webinar.description.substring(0, 80)}...
              </p>

              <div style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px"
              }}>

                <Link to={`/webinar/${webinar.id}`}>
                  <button style={{
                    background: "#10b981",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer"
                  }}>
                    View
                  </button>
                </Link>

                <Link to={`/admin/edit/${webinar.id}`}>
                  <button style={{
                    background: "#f59e0b",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer"
                  }}>
                    Edit
                  </button>
                </Link>

                <button
                  onClick={() => handleDelete(webinar.id)}
                  style={{
                    background: "#ef4444",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        ) : (
          <p>No webinars found.</p>
        )}

      </div>

    </div>
  );
}