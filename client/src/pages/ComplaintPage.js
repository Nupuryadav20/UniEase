import React, { useState } from "react";

function ComplaintPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="complaint-container">
      <div className="complaint-card">
        <h2>🛠 Register Complaint</h2>

        {submitted && (
          <div className="success-message">
            Complaint submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          <div className="form-group">
            <label>Room Number</label>
            <input type="text" placeholder="Enter room number" required />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select required>
              <option value="">Select category</option>
              <option>Electrical</option>
              <option>Water</option>
              <option>Cleanliness</option>
              <option>Internet</option>
            </select>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <div className="priority-options">
              <label><input type="radio" name="priority" /> Low</label>
              <label><input type="radio" name="priority" /> Medium</label>
              <label><input type="radio" name="priority" /> High</label>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Describe your issue" required></textarea>
          </div>

          <div className="form-group">
            <label>Upload Image (Optional)</label>
            <input type="file" />
          </div>

          <button type="submit" className="submit-btn">
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
}

export default ComplaintPage;