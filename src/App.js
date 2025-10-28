import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FormPage from "./FormPage";
import EntriesPage from "./EntriesPage";

const App = () => {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/">📝 Submit Form</Link>
        <Link to="/entries">📋 View Entries</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/entries" element={<EntriesPage />} />
      </Routes>
    </Router>
  );
};

export default App;
