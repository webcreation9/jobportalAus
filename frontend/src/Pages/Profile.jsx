import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, uploadResume, deleteResume, getMe } from '../services/userService';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState({
    name: '',
    email: user?.email || '',
    phone: '',
    location: '',
    resumeUrl: '',
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getMe();
        setProfile({
          name: res.data.name || '',
          email: res.data.email || user?.email || '',
          phone: res.data.phone || '',
          location: res.data.location || '',
          resumeUrl: res.data.resumeUrl || '',
        });
      } catch (err) {
        // If backend not ready, use defaults
        setProfile((p) => ({ ...p, email: user?.email || '' }));
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await updateProfile(profile);
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile.');
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (!file) return setError('Please select a file first.');
    const formData = new FormData();
    formData.append('resume', file);
    try {
      const res = await uploadResume(formData);
      setProfile({ ...profile, resumeUrl: res.data.resumeUrl });
      setMessage('Resume uploaded successfully.');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload resume.');
    }
  };

  const handleDeleteResume = async () => {
    setMessage('');
    setError('');
    try {
      await deleteResume();
      setProfile({ ...profile, resumeUrl: '' });
      setMessage('Resume deleted.');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete resume.');
    }
  };

  if (loading) return <div className="profile-page">Loading profile...</div>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1 className="profile-title">My Profile</h1>

        {message && <p style={{ color: 'green', marginBottom: 10 }}>{message}</p>}
        {error && <p style={{ color: 'red', marginBottom: 10 }}>{error}</p>}

        <form onSubmit={handleSave}>
          <div className="profile-field">
            <label>Full Name</label>
            <input name="name" value={profile.name} onChange={handleChange} placeholder="Your full name" />
          </div>
          <div className="profile-field">
            <label>Email</label>
            <input name="email" value={profile.email} onChange={handleChange} disabled />
          </div>
          <div className="profile-field">
            <label>Phone</label>
            <input name="phone" value={profile.phone} onChange={handleChange} placeholder="04XX XXX XXX" />
          </div>
          <div className="profile-field">
            <label>Location</label>
            <input name="location" value={profile.location} onChange={handleChange} placeholder="Sydney, NSW" />
          </div>

          <button type="submit" className="profile-btn">Save Changes</button>
        </form>

        <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #e4e2e0' }} />

        <h2 className="profile-title" style={{ fontSize: 20 }}>Resume</h2>
        {profile.resumeUrl ? (
          <div>
            <p>
              Current resume: <a href={profile.resumeUrl} target="_blank" rel="noreferrer">View Resume</a>
            </p>
            <button onClick={handleDeleteResume} className="profile-btn danger">Delete Resume</button>
          </div>
        ) : (
          <p>No resume uploaded yet.</p>
        )}

        <form onSubmit={handleUpload} style={{ marginTop: 15 }}>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
          <button type="submit" className="profile-btn" style={{ marginTop: 10 }}>Upload Resume</button>
        </form>

        <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #e4e2e0' }} />

        <button onClick={logout} className="profile-btn danger">Sign Out</button>
      </div>
    </div>
  );
};

export default Profile;