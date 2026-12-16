// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './JobSearch.css';

// const JobSearch = () => {
//   const [jobs, setJobs] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [jobType, setJobType] = useState('');
//   const [workMode, setWorkMode] = useState('');
//   const [selectedJob, setSelectedJob] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/jobs')
//       .then((res) => {
//         setJobs(res.data);
//         setFiltered(res.data);
//         if (res.data.length > 0) setSelectedJob(res.data[0]);
//       })
//       .catch((err) => console.error('Failed to load jobs', err))
//       .finally(() => setLoading(false));
//   }, []);

//   useEffect(() => {
//     let result = jobs;
//     if (search) {
//       const q = search.toLowerCase();
//       result = result.filter(
//         (j) =>
//           j.title.toLowerCase().includes(q) ||
//           j.companyName.toLowerCase().includes(q)
//       );
//     }
//     if (jobType) result = result.filter((j) => j.jobType === jobType);
//     if (workMode) result = result.filter((j) => j.workMode === workMode);
//     setFiltered(result);
//     if (result.length > 0 && !result.includes(selectedJob)) setSelectedJob(result[0]);
//   }, [search, jobType, workMode, jobs]);

//   const handleApply = async (jobId) => {
//     const token = localStorage.getItem('token');
//     const role = localStorage.getItem('role');
//     if (!token) {
//       alert('Please login to apply.');
//       return navigate('/login');
//     }
//     if (role !== 'seeker') {
//       alert('Only job seekers can apply.');
//       return;
//     }
//     try {
//       await axios.post(
//         `http://localhost:5000/api/jobs/${jobId}/apply`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert('Application submitted successfully!');
//     } catch (err) {
//       alert(err.response?.data?.error || 'Failed to apply.');
//     }
//   };

//   if (loading) return <div className="jobsearch-loading">Loading jobs...</div>;

//   return (
//     <div className="jobsearch-page">
//       {/* Search Header */}
//       <div className="jobsearch-header">
//         <div className="jobsearch-controls">
//           <input
//             type="text"
//             placeholder="Job title or keyword"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="jobsearch-input"
//           />
//           <select value={jobType} onChange={(e) => setJobType(e.target.value)} className="jobsearch-select">
//             <option value="">All Job Types</option>
//             <option value="Full Time">Full Time</option>
//             <option value="Part Time">Part Time</option>
//             <option value="Casual">Casual</option>
//             <option value="Contract">Contract</option>
//             <option value="Temporary">Temporary</option>
//           </select>
//           <select value={workMode} onChange={(e) => setWorkMode(e.target.value)} className="jobsearch-select">
//             <option value="">All Work Modes</option>
//             <option value="On-site">On-site</option>
//             <option value="Remote">Remote</option>
//             <option value="Hybrid">Hybrid</option>
//           </select>
//         </div>
//       </div>

//       {/* Main Layout: Left list, Right details */}
//       <div className="jobsearch-layout">
//         <aside className="jobsearch-list">
//           <h3>{filtered.length} jobs found</h3>
//           {filtered.length === 0 && <p>No jobs match your filters.</p>}
//           {filtered.map((job) => (
//             <div
//               key={job._id}
//               className={`jobsearch-card ${selectedJob?._id === job._id ? 'active' : ''}`}
//               onClick={() => setSelectedJob(job)}
//             >
//               <h4>{job.title}</h4>
//               <p className="jobsearch-company">{job.companyName}</p>
//               <p className="jobsearch-meta">
//                 {job.jobType} • {job.workMode}
//               </p>
//               <p className="jobsearch-salary">{job.salary}</p>
//             </div>
//           ))}
//         </aside>

//         <section className="jobsearch-detail">
//           {selectedJob ? (
//             <div className="jobsearch-detail-card">
//               <h2>{selectedJob.title}</h2>
//               <p className="jobsearch-company">{selectedJob.companyName}</p>
//               <p className="jobsearch-meta">
//                 {selectedJob.jobType} • {selectedJob.workMode} • {selectedJob.salary}
//               </p>
//               <hr />
//               <h3>Job Description</h3>
//               <p>{selectedJob.description}</p>
//               <button
//                 className="jobsearch-apply-btn"
//                 onClick={() => handleApply(selectedJob._id)}
//               >
//                 Apply Now
//               </button>
//             </div>
//           ) : (
//             <div className="jobsearch-detail-empty">Select a job to view details</div>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default JobSearch;

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './JobSearch.css';

const JobSearch = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const initialJobType = params.get('jobType') || '';
  const initialCategory = params.get('category') || '';
  const preselectedId = location.state?.selectedJobId || null;

  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [jobType, setJobType] = useState(initialJobType);
  const [workMode, setWorkMode] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeJobId, setActiveJobId] = useState(preselectedId);

  // Fetch all jobs
  useEffect(() => {
    axios.get('http://localhost:5000/api/jobs')
      .then((res) => {
        setJobs(res.data);
        setFiltered(res.data);
      })
      .catch((err) => console.error('Failed to load jobs', err))
      .finally(() => setLoading(false));
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...jobs];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.companyName.toLowerCase().includes(q)
      );
    }
    if (jobType) result = result.filter((j) => j.jobType === jobType);
    if (workMode) result = result.filter((j) => j.workMode === workMode);
    if (initialCategory) {
      // Optional: filter by category text contained in title/description
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(initialCategory.toLowerCase()) ||
          j.description.toLowerCase().includes(initialCategory.toLowerCase())
      );
    }
    setFiltered(result);
  }, [search, jobType, workMode, jobs, initialCategory]);

  // Auto-select job if navigated with state
  useEffect(() => {
    if (preselectedId && jobs.length > 0) {
      const found = jobs.find((j) => j._id === preselectedId);
      if (found) setSelectedJob(found);
    }
  }, [preselectedId, jobs]);

  const handleApply = async (jobId) => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (!token) { alert('Please login to apply.'); return navigate('/login'); }
    if (role !== 'seeker') { alert('Only job seekers can apply.'); return; }
    try {
      await axios.post(
        `http://localhost:5000/api/jobs/${jobId}/apply`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Application submitted successfully!');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to apply.');
    }
  };

  const postedAgo = (dateStr) => {
    if (!dateStr) return 'Recently';
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days <= 0) return 'Posted today';
    return `Posted ${days}d ago`;
  };

  if (loading) return <div className="jobsearch-loading">Loading jobs...</div>;

  return (
    <div className="jobsearch-page">
      {/* Top Search Bar */}
      <div className="jobsearch-header">
        <div className="jobsearch-top-row">
          <input
            type="text"
            placeholder="Job title or keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="jobsearch-input"
          />
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="jobsearch-select"
          >
            <option value="">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Casual">Casual</option>
            <option value="Contract">Contract</option>
            <option value="Temporary">Temporary</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Internship">Internship</option>
          </select>
          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            className="jobsearch-select"
          >
            <option value="">All Work Modes</option>
            <option value="On-site">On-site</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <div className="jobsearch-filter-row">
          <button className="filter-pill active">All filters</button>
          <button className="filter-pill">Work type</button>
          <button className="filter-pill">Contract type</button>
          <button className="filter-pill">Pay range</button>
          <button className="filter-pill">Posted within</button>
          <span className="save-search">🔖 Save search</span>
        </div>
      </div>

      {/* Split Layout */}
      <div className="jobsearch-layout">
        {/* LEFT: scrollable list */}
        <aside className="jobsearch-left">
          <div className="jobsearch-list-header">
            <h2>Jobs in Australia</h2>
            <span className="jobsearch-count">{filtered.length} jobs</span>
          </div>

          <div className="jobsearch-cards-scroll">
            {filtered.length === 0 && (
              <div className="jobsearch-empty-list">
                No jobs match your filters.
              </div>
            )}

            {filtered.map((job) => (
              <div
                key={job._id}
                className={`jobsearch-card ${selectedJob?._id === job._id ? 'active' : ''}`}
                onClick={() => setSelectedJob(job)}
              >
                <div className="jobsearch-card-banner"></div>
                <div className="jobsearch-card-body">
                  <span className="jobsearch-posted">{postedAgo(job.createdAt)}</span>
                  <h3 className="jobsearch-card-title">{job.title}</h3>
                  <p className="jobsearch-company">{job.companyName}</p>
                  <p className="jobsearch-meta">
                    {job.workMode} • {job.jobType}
                  </p>
                  <p className="jobsearch-salary">{job.salary}</p>

                  <div className="jobsearch-keypoints">
                    <span className="keypoint-title">✦ KEY POINTS WE FOUND</span>
                    <ul>
                      {job.description
                        .split(/[\n\.]/)
                        .filter((s) => s.trim().length > 20)
                        .slice(0, 3)
                        .map((point, idx) => (
                          <li key={idx}>{point.trim()}</li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* RIGHT: details */}
        <section className="jobsearch-right">
          {selectedJob ? (
            <div className="jobsearch-detail-card">
              <div className="detail-header">
                <div>
                  <h1>{selectedJob.title}</h1>
                  <p className="detail-company">{selectedJob.companyName}</p>
                  <p className="detail-meta">
                    {selectedJob.workMode} • {selectedJob.jobType}
                  </p>
                  <p className="detail-salary">{selectedJob.salary}</p>
                </div>
                <button
                  className="jobsearch-apply-btn"
                  onClick={() => handleApply(selectedJob._id)}
                >
                  Apply Now
                </button>
              </div>
              <hr />
              <h3>Job Description</h3>
              <p className="detail-description">{selectedJob.description}</p>
            </div>
          ) : (
            <div className="jobsearch-detail-empty">
              <p>Select a job to view details</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default JobSearch;