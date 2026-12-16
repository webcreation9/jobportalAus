import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css'; // Create this CSS file

const Login = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1 = Email, 2 = OTP
  const [role, setRole] = useState('seeker'); // 'seeker' or 'employer'
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/send-otp', { email, role });
      setStep(2);
      setError('');
    } catch (err) {
      setError('Failed to send code. Try again.');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { email, otp });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      navigate(res.data.role === 'employer' ? '/hire' : '/');
    } catch (err) {
      setError('Invalid or expired code.');
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/google', {
        credential: credentialResponse.credential,
        role
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      navigate(res.data.role === 'employer' ? '/hire' : '/');
    } catch (err) {
      setError('Google login failed.');
    }
  };

  return (<div className="seek-auth-page">
    {/* Top SEEK Logo Area */}
    <div className="seek-logo-header">
      <Link to="/" className="seek-logo">Aus<span>Careers</span></Link>
      <Link to={role === 'seeker' ? '/hire' : '/'} className="seek-emp-switch">
        {role === 'seeker' ? 'Are you an employer?' : 'Are you a job seeker?'}
      </Link>
    </div>

    <div className="seek-auth-card">
      {/* Role Toggle (optional, can be hidden to match SEEK) */}
      <div className="seek-role-toggle">
        <button className={role === 'seeker' ? 'active' : ''} onClick={() => setRole('seeker')}>Job Seeker</button>
        <button className={role === 'employer' ? 'active' : ''} onClick={() => setRole('employer')}>Employer</button>
      </div>

      {step === 1 ? (
        <div className="seek-auth-body">
          <h1 className="seek-title">Register</h1>
          
          {/* Google Button - Keep using the official component but wrap it */}
         {/* <div className="seek-google-wrapper">
            <GoogleLogin 
              onSuccess={handleGoogleSuccess} 
              onError={() => setError('Google Login Failed')}
              text="continue_with" 
              shape="rectangular"
              width="100%"
            />
          </div> 

          <div className="seek-divider">
            <span>or</span>
          </div> */}

          <form onSubmit={handleSendOtp} className="seek-form">
            <label className="seek-label">Email address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="seek-input"
              placeholder="" 
            />
            
            {/* If a success banner is needed, refer to screenshot 2 and add a div here */}
            
            <button type="submit" className="seek-btn-main">
              Email me a sign in code
            </button>
          </form>
          
          {error && <p className="seek-error">{error}</p>}
          
          <p className="seek-footer-link">
            Already have an account? <span onClick={() => setStep(1)}>Sign in</span>
          </p>
        </div>
      ) : (
        <div className="seek-auth-body">
          <h1 className="seek-title">Check your email for a code</h1>
          <p className="seek-subtitle">
            Enter the 6-digit code we sent to <strong>{email}</strong>
          </p>
          
          <form onSubmit={handleVerifyOtp} className="seek-form">
            <input 
              type="text" 
              value={otp} 
              onChange={(e) => setOtp(e.target.value)} 
              maxLength="6" 
              required 
              placeholder="000000" 
              className="seek-otp-input"
            />
            <button type="submit" className="seek-btn-main">Sign in</button>
          </form>
          
          {error && <p className="seek-error">{error}</p>}
          
          <div className="seek-otp-actions">
            <p>Can't find it? It may take a minute. Check your spam or <a href="#">resend the code</a></p>
            <button className="seek-btn-link" onClick={() => setStep(1)}>Back to sign in options</button>
          </div>
        </div>
      )}
    </div>
    
    {/* SEEK Style Bottom Footer Links */}
    <div className="seek-footer-links">
      <a href="#">Security & Privacy</a>
      <a href="#">Terms & Conditions</a>
      <a href="#">Protect yourself online</a>
      <a href="#">Contact</a>
    </div>
  </div>
    // <div className="auth-container">
    //   <div className="auth-card">
    //     <div className="auth-header">
    //       <Link to="/" className="auth-logo">Aus<span>Careers</span></Link>
    //       <Link to={role === 'seeker' ? '/hire' : '/'} className="auth-switch">
    //         {role === 'seeker' ? 'Are you an employer?' : 'Are you a job seeker?'}
    //       </Link>
    //     </div>

    //     <div className="auth-toggle">
    //       <button className={role === 'seeker' ? 'active' : ''} onClick={() => setRole('seeker')}>Job Seeker</button>
    //       <button className={role === 'employer' ? 'active' : ''} onClick={() => setRole('employer')}>Employer</button>
    //     </div>

    //     {step === 1 ? (
    //       <div className="auth-body">
    //         <h2>Sign in or Register</h2>
    //         <p className="auth-sub">Use your email to continue</p>
            
    //         <div className="google-btn-wrapper">
    //           <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => setError('Google Login Failed')} />
    //         </div>

    //         <div className="auth-divider"><span>or</span></div>

    //         <form onSubmit={handleSendOtp}>
    //           <label>Email address</label>
    //           <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
    //           <button type="submit" className="auth-btn-main">Email me a sign in code</button>
    //         </form>
            
    //         {error && <p className="auth-error">{error}</p>}
    //         <p className="auth-footer">By continuing you agree to our Terms.</p>
    //       </div>
    //     ) : (
    //       <div className="auth-body">
    //         <h2>Check your email</h2>
    //         <p className="auth-sub">Enter the 6-digit code sent to {email}</p>
            
    //         <form onSubmit={handleVerifyOtp}>
    //           <input 
    //             type="text" 
    //             value={otp} 
    //             onChange={(e) => setOtp(e.target.value)} 
    //             maxLength="6" 
    //             required 
    //             placeholder="000000"  
    //             className="otp-input"
    //           />
    //           <button type="submit" className="auth-btn-main">Sign in</button>
    //         </form>
            
    //         {error && <p className="auth-error">{error}</p>}
    //         <button className="auth-btn-link" onClick={() => setStep(1)}>Back to email</button>
    //       </div>
    //     )}
    //   </div>
    // </div>
  );
};

export default Login;