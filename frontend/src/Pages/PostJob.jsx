import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './PostJob.css';

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    jobType: 'Full Time',
    workMode: 'On-site',
    salary: '',
    companyName: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/jobs', formData, {
        headers: { Authorization: `Bearer ${token}` },
      }); 
      alert('Job posted successfully!');
      navigate('/hire');
    } catch (err) {
      setError(err.response?.data?.error || 'Error posting job. Make sure you are logged in as an employer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="post-job-page">
      <div className="post-job-container">
        <div className="post-job-header">
          <h1>Post a New Job</h1>
          <p>Find the perfect candidate for your team.</p>
        </div>

        {error && <p className="post-job-error">{error}</p>}

        <form onSubmit={handleSubmit} className="post-job-form">
          <div className="form-group">
            <label>Job Title</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Senior Software Engineer"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              name="companyName"
              placeholder="e.g. TechCorp Australia"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Job Type</label>
              <select name="jobType" onChange={handleChange}>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Casual">Casual</option>
                <option value="Contract">Contract</option>
                <option value="Temporary">Temporary</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div className="form-group">
              <label>Work Mode</label>
              <select name="workMode" onChange={handleChange}>
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Salary Range</label>
            <input
              type="text"
              name="salary"
              placeholder="e.g. $90,000 - $110,000 + super"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Job Description</label>
            <textarea
              name="description"
              rows="6"
              placeholder="We are looking for a highly skilled..."
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? 'Publishing...' : 'Publish Job'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;