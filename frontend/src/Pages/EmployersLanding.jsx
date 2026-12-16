import React from 'react';
import { Link } from 'react-router-dom';
import EmployerNavbar from '../Component/EmployerNavbar';
import './EmployersLanding.css';
import EmployerFooter from '../Component/EmployerFooter';

const EmployersLanding = () => {  
  return (
    <div className="emp-landing-page">
      <EmployerNavbar />

      {/* Hero Section */}
      <section className="emp-hero">
        <div className="emp-hero-container">
          <div className="emp-hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
              alt="Professional candidate" 
              className="emp-hero-image"
            />
          </div>
          <div className="emp-hero-content">
            <span className="emp-hero-badge">AUS CAREERS FOR EMPLOYERS</span>
            <h1 className="emp-hero-title">
              Let's hire your<br />
              next great<br />
              candidate. <em>Fast.</em>
            </h1>
            <p className="emp-hero-desc">
              No matter the skills, experience or qualifications you're looking for, 
              you'll find the right people here.
            </p>
            <Link to="/hire/post" className="emp-hero-btn">
              Post a job
            </Link>
          </div>
          <div className="emp-hero-curve">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,0 L45,0 C60,40 70,200 100,100 L100,100 L0,100 Z" fill="#003580" />
            </svg> 
          </div>
        </div>
      </section> 

      {/* Existing Value Section */}
      <section className="emp-value-strip">
        <div className="emp-value-container">
          <h2>Why hire with Aus Careers?</h2>
          <div className="emp-value-grid">
            <div className="emp-value-card">
              <h3>Millions of candidates</h3>
              <p>Reach qualified talent across Australia.</p>
            </div>
            <div className="emp-value-card">
              <h3>Smart matching</h3>
              <p>AI surfaces the right candidates faster.</p>
            </div>
            <div className="emp-value-card">
              <h3>Verified profiles</h3>
              <p>Every resume is screened for authenticity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEW: Everything You Need Section ===== */}
      <section className="emp-features-section"> 
        <div className="emp-container">
          <div className="emp-section-header">
            <h2>We have all you need to hire the right people</h2>
          </div>
          <div className="emp-features-grid">
            <div className="emp-feature-card">
              <div className="emp-icon-wrap">⚡</div>
              <h3>Faster shortlisting</h3>
              <p>Assist, your AI hiring partner, surfaces your strongest applicants for you.</p>
            </div>
            <div className="emp-feature-card">
              <div className="emp-icon-wrap">🎯</div>
              <h3>Reach the right talent</h3>
              <p>We learn what your business needs to uncover the right people for you.</p>
            </div>
            <div className="emp-feature-card">
              <div className="emp-icon-wrap">💰</div>
              <h3>Value with every ad</h3>
              <p>Flexible options to suit your needs and stretch your budget further.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEW: 3 Simple Steps Section ===== */}
      <section className="emp-steps-section">
        <div className="emp-container">
          <div className="emp-section-header">
            <h2>Start hiring in 3 simple steps</h2>
          </div>
          <div className="emp-steps-grid">
            <div className="emp-step">
              <div className="emp-step-number">1</div>
              <h4>Register securely online</h4>
              <p>Create and verify an account with your email address.</p>
            </div>
            <div className="emp-step">
              <div className="emp-step-number">2</div>
              <h4>Post your job ad</h4>
              <p>Our step-by-step guide helps you create a great job ad.</p>
            </div>
            <div className="emp-step">
              <div className="emp-step-number">3</div>
              <h4>Sort applications easily</h4>
              <p>Our tools make it easy to identify the best people for your job.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEW: AI & Hiring Partners Section ===== */}
      <section className="emp-partners-section">
        <div className="emp-container">
          <div className="emp-partner-block">
            <h3>Your always-on hiring partner</h3>
            <p>Assist guides you through every step of hiring. It surfaces your strongest applicants, runs AI pre-screening, and checks references, so you spend less time on admin and more time on the right hire.</p>
          </div>
          <div className="emp-partner-block">
            <h3>Find more of the right candidates</h3>
            <p>Talent Search gives you the flexibility to explore our talent database and connect with the right people when you need them.</p>
          </div>
          <div className="emp-partner-block">
            <h3>Fast, simple on-demand staffing for your business</h3>
            <p>Need to fill a gap in your business now? Sidekicker has partnered with us to help you scale your team at short notice, with pre-vetted, reliable staff ready to work when you need them.</p>
          </div>
        </div>
      </section>

      {/* ===== NEW: Testimonials Section ===== */}
       <section className="emp-testimonials-section">
        <div className="emp-container">
          <div className="emp-section-header">
            <h2>Why employers choose us</h2>
          </div>
          <div className="emp-testimonials-grid">
            <div className="emp-testimonial-card">
              <p>“Placing ads is seamless and effective. We received great candidates for the advertised position and fulfilled our need within our timeline.”</p>
            </div>
            <div className="emp-testimonial-card">
              <p>“It was an easy process and we were able to select our perfect applicant from several good applicants.”</p>
            </div>
            <div className="emp-testimonial-card">
              <p>“Found the system very easy to use and the ability to filter through applicants and place into different categories was very user friendly.”</p>
            </div>
            <div className="emp-testimonial-card">
              <p>“The platform is user friendly and customer service team helpful.”</p>
            </div>
          </div>
        </div>
      </section>  

      {/* ===== NEW: Resources & Support Section (Pre-Footer) ===== */}
      <section className="emp-resources-section">
        <div className="emp-container">
          <div className="emp-resources-content">
            <h2>Be supported at every step of your hiring journey</h2>
            <p>From how to attract the right people to what keeps them happy, we’ve got guides, tools, templates and tips to help you make the right hiring decisions.</p>
            <Link to="/hire/resources" className="emp-hero-btn">
              Explore Resources
            </Link>
          </div>
        </div>
      </section>
 <EmployerFooter/>
     
    </div>
  );
};

export default EmployersLanding;