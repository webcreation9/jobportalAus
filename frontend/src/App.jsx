// import { Routes, Route } from 'react-router-dom';   
// import Navbar from './Component/Navbar';  
// import Footer from './Component/Footer';
// import Home from './Pages/Home';
// import AboutUs from './Pages/AboutUs';   
// import CareerAdvice from './Pages/CareerAdvice';   
// import AdviceCategory from './Pages/AdviceCategory'; 
// import AdviceArticle from './Pages/AdviceArticle';
// import EmployersLanding from './Pages/EmployersLanding'; 
// import './App.css';
// // Seeker layout: Navbar + Footer wrap the job-seeker pages only
// function SeekerLayout({ children }) { 
//   return ( 
//     <>
//       <Navbar />
//       <main>{children}</main> 
//       <Footer /> 
      
//     </>
//   );
// }

// function App() {
//   return (
//     <Routes>
//       {/* ---- Job seeker routes (share Navbar + Footer) ---- */}
//       <Route path="/" element={<SeekerLayout><Home /></SeekerLayout>} />
//       <Route path="/about" element={<SeekerLayout><AboutUs /></SeekerLayout>} />
//       <Route path="/career-advice" element={<SeekerLayout><CareerAdvice /></SeekerLayout>} />
//       <Route path="/career-advice/category/career/:slug" element={<SeekerLayout><AdviceCategory /></SeekerLayout>} />
//       <Route path="/career-advice/article/:slug" element={<SeekerLayout><AdviceArticle /></SeekerLayout>} />
//       {/* ---- Employer route: standalone, uses EmployerNavbar internally ---- */}
//       <Route path="/hire" element={<EmployersLanding />} />
//     </Routes>    
//   ); 
// }
// api.interceptors (use)=>{

// export default App; 
// frontend/src/App.jsx  

// import { Routes, Route, Navigate } from 'react-router-dom';
// import Navbar from './Component/Navbar';
// import Footer from './Component/Footer';
// import Home from './Pages/Home';
// import AboutUs from './Pages/AboutUs';
// import CareerAdvice from './Pages/CareerAdvice';
// import AdviceCategory from './Pages/AdviceCategory';
// import AdviceArticle from './Pages/AdviceArticle';
// import EmployersLanding from './Pages/EmployersLanding';
// import Login from './Pages/Login';
// import PostJob from './Pages/PostJob';
// import Profile from './pages/Profile'; // assuming exists, or create placeholder
// import ProtectedRoute from './Component/ProtectedRoute';
// import './App.css';

// function SeekerLayout({ children }) {
//   return (
//     <>
//       <Navbar />
//       <main>{children}</main>
//       <Footer />
//     </>
//   );
// }

// // Simple JobSearch placeholder (create actual file if needed)
// const JobSearchPlaceholder = () => (
//   <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
//     <h1>Find Jobs</h1>
//     <p>Job search page coming soon. Check latest jobs on the home page!</p>
//   </div>
// );

// function App() {
//   return (
//     <Routes>
//       {/* Public + Seeker pages */}
//       <Route path="/" element={<SeekerLayout><Home /></SeekerLayout>} />
//       <Route path="/about" element={<SeekerLayout><AboutUs /></SeekerLayout>} />
//       <Route path="/career-advice" element={<SeekerLayout><CareerAdvice /></SeekerLayout>} />
//       <Route path="/career-advice/category/career/:slug" element={<SeekerLayout><AdviceCategory /></SeekerLayout>} />
//       <Route path="/career-advice/article/:slug" element={<SeekerLayout><AdviceArticle /></SeekerLayout>} />
//       <Route path="/jobs" element={<SeekerLayout><JobSearchPlaceholder /></SeekerLayout>} />

//       {/* Auth pages */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Login />} /> {/* Same component handles both */}

//       {/* Protected Seeker pages */}
//       <Route
//         path="/profile"
//         element={
//           <ProtectedRoute>
//             <SeekerLayout><Profile /></SeekerLayout>
//           </ProtectedRoute>
//         }
//       />

//       {/* Employer pages */}
//       <Route path="/hire" element={<EmployersLanding />} />
//       {/* <Route
//         path="/hire/post"
//         element={
//           <ProtectedRoute allowedRole="employer">
//             <PostJob />
//           </ProtectedRoute>
//         }
//       /> */}
//       <Route path="/hire/post" element={<PostJob />} />

//       {/* Fallback */}
//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }

// export default App;


// import { Routes, Route, Navigate } from 'react-router-dom';
// import Navbar from './Component/Navbar';
// import Footer from './Component/Footer';
// import Home from './pages/Home';
// import AboutUs from './pages/AboutUs';
// import CareerAdvice from './pages/CareerAdvice';
// import AdviceCategory from './Pages/AdviceCategory';
// import AdviceArticle from './Pages/AdviceArticle';
// import EmployersLanding from './pages/EmployersLanding';
// import Login from './pages/Login';
// import PostJob from './pages/PostJob';
// import JobSearch from './Pages/JobSearch';
// import Profile from './pages/Profile';
// import ProtectedRoute from './Component/ProtectedRoute';
// import './App.css';

import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Footer from './Component/Footer';
import Home from './Pages/Home';
import AboutUs from './Pages/AboutUs';
import CareerAdvice from './Pages/CareerAdvice';
import AdviceCategory from './Pages/AdviceCategory';
import AdviceArticle from './Pages/AdviceArticle';
import EmployersLanding from './Pages/EmployersLanding';
import Login from './Pages/Login';
import PostJob from './Pages/PostJob';
import JobSearch from './Pages/JobSearch';
import Profile from './Pages/Profile';
import ProtectedRoute from './Component/ProtectedRoute';
import './App.css';

function SeekerLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      {/* Public + Seeker pages */}
      <Route path="/" element={<SeekerLayout><Home /></SeekerLayout>} />
      <Route path="/about" element={<SeekerLayout><AboutUs /></SeekerLayout>} />
      <Route path="/career-advice" element={<SeekerLayout><CareerAdvice /></SeekerLayout>} />
      <Route path="/career-advice/category/career/:slug" element={<SeekerLayout><AdviceCategory /></SeekerLayout>} />
      <Route path="/career-advice/article/:slug" element={<SeekerLayout><AdviceArticle /></SeekerLayout>} />
      <Route path="/jobs" element={<SeekerLayout><JobSearch /></SeekerLayout>} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Login />} />

      {/* Protected */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <SeekerLayout><Profile /></SeekerLayout>
          </ProtectedRoute>
        }
      />

      {/* Employer */}
      <Route path="/hire" element={<EmployersLanding />} />
      {/* <Route
        path="/hire/post"
        element={
          <ProtectedRoute allowedRole="employer">
            <PostJob />
          </ProtectedRoute>
        }
      /> */}
      <Route path="/hire/post" element={<PostJob />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;