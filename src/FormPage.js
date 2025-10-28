import React, { useState, useEffect } from "react";
import axios from "axios";
import "./FormPage.css";

const API_URL = "http://localhost:1337/api/forms";

const FormPage = () => {
  const [formData, setFormData] = useState({
    Username: "",
    email: "",
    Message: "",
  });

  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, { data: formData });
      setStatus("✅ Message submitted successfully!");
      setFormData({ Username: "", email: "", Message: "" });
      fetchEntries();
      setTimeout(() => setStatus(""), 3000);
    } catch (err) {
      console.error(err);
      setStatus("❌ Error submitting form");
    }
  };

  // Fetch all form entries
  const fetchEntries = async () => {
    try {
      const res = await axios.get(API_URL);
      setEntries(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  return (
    <div className="container">
      <h1 className="title">📨 Contact Form</h1>

      {/* Form Section */}
      <form className="form-card" onSubmit={handleSubmit}>
        <input
          type="text"
          name="Username"
          placeholder="Enter your name"
          value={formData.Username}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="Message"
          placeholder="Type your message..."
          value={formData.Message}
          onChange={handleChange}
          required
        />
        <button type="submit">Send Message</button>
      </form>

      {status && <p className="status">{status}</p>}

      
      
    </div>
  );
};

export default FormPage;
