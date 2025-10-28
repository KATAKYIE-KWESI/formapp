import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FormPage.css"; // reuse same styles

const API_URL = "http://localhost:1337/api/forms";

const EntriesPage = () => {
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState("");

  // Fetch all entries
  const fetchEntries = async () => {
    try {
      const res = await axios.get(API_URL);
      setEntries(res.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // Delete entry
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setEntries((prevEntries) => prevEntries.filter((item) => item.id !== id)); // instantly update frontend
      setStatus("🗑️ Entry deleted successfully!");
      setTimeout(() => setStatus(""), 3000);
    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      setStatus("❌ Error deleting entry");
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  return (
    <div className="container">
      <h1 className="title">📋 All Submitted Entries</h1>
      {status && <p className="status">{status}</p>}

      <div className="entries">
        {entries.length === 0 ? (
          <p className="empty">No messages yet</p>
        ) : (
          entries.map((item) => (
            <div key={item.id} className="entry-card">
              <h3>{item.Username || "No Name"}</h3>
              <p><b>Email:</b> {item.email || "No Email"}</p>
              <p className="message">“{item.Message || "No Message"}”</p>
              <span className="timestamp">
                {item.createdAt
                  ? new Date(item.createdAt).toLocaleString()
                  : "Unknown Date"}
              </span>

              {/* 🗑️ Delete button */}
              <button
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EntriesPage;
