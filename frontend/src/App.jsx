// frontend/src/App.jsx
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './features/auth/AuthContext';
import Home from './features/jobs/Home';
import CreateJob from './features/jobs/CreateJob';
import JobsPage from './features/jobs/JobsPage';
import JobDetails from './features/jobs/JobDetails';
import SignUp from './features/auth/SignUp';
import LogIn from './features/auth/LogIn';

// A component to protect private routes
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// The main layout containing Nav and Footer
const AppLayout = () => {
  const location = useLocation();
  const { user, logout } = useAuth(); // Pull global auth state

  // Hide Nav/Footer on Login/Signup pages for a cleaner look
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen font-sans antialiased text-on-background selection:bg-primary-container/30 flex flex-col">
      
      {/* TopNavBar */}
      {!isAuthPage && (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_40px_60px_-15px_rgba(0,0,0,0.05)] border-b border-outline-variant/10">
          <div className="flex justify-between items-center h-20 px-8 max-w-7xl mx-auto font-sans antialiased tracking-tight text-base">
            <Link to="/" className="text-2xl font-black tracking-tighter text-primary-container">
              CareerPulse
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link 
                to="/jobs" 
                className={`font-semibold transition-colors ${location.pathname === '/jobs' ? 'text-primary-container border-b-2 border-primary-container pb-1' : 'text-on-surface-variant hover:text-primary-container'}`}
              >
                Find Jobs
              </Link>
              <Link 
                to="/post-job" 
                className={`font-semibold transition-colors ${location.pathname === '/post-job' ? 'text-primary-container border-b-2 border-primary-container pb-1' : 'text-on-surface-variant hover:text-primary-container'}`}
              >
                Post a Job
              </Link>
              <button className="text-on-surface-variant hover:text-primary-container transition-colors font-semibold">About Us</button>
            </div>
            
            {/* Dynamic Auth UI */}
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <span className="text-sm font-bold text-on-surface-variant mr-2">Hi, {user.fullName.split(' ')[0]}</span>
                  <button onClick={logout} className="px-5 py-2 text-secondary-container font-medium hover:opacity-80 transition-all">Log Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-5 py-2 text-primary-container font-medium hover:opacity-80 transition-all duration-300 active:scale-95 transform">Log In</Link>
                  <Link to="/signup" className="px-6 py-2.5 bg-primary-container text-white rounded-full font-bold hover:opacity-80 transition-all duration-300 active:scale-95 transform">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content & Routes */}
      <div className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<JobsPage />} /> 
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />
          
          {/* PROTECTED ROUTE */}
          <Route 
            path="/post-job" 
            element={
              <ProtectedRoute>
                <CreateJob />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>

      {/* Footer */}
      {!isAuthPage && (
        <footer className="bg-surface-container-high w-full border-t border-outline-variant/20 mt-auto">
          <div className="max-w-7xl mx-auto px-8 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-2 md:col-span-1">
                <div className="text-xl font-black text-on-surface mb-6">CareerPulse</div>
                <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
                  Redefining the hiring experience through editorial precision and local community impact.
                </p>
              </div>
              <div>
                <h4 className="text-on-surface font-bold mb-6 text-sm uppercase tracking-wider">Platform</h4>
                <ul className="space-y-4">
                  <li><button className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">About</button></li>
                  <li><button className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Careers</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-on-surface font-bold mb-6 text-sm uppercase tracking-wider">Resources</h4>
                <ul className="space-y-4">
                  <li><button className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Blog</button></li>
                  <li><button className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Contact</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-on-surface font-bold mb-6 text-sm uppercase tracking-wider">Legal</h4>
                <ul className="space-y-4">
                  <li><button className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Terms</button></li>
                  <li><button className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Privacy</button></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-outline-variant/20 flex justify-between items-center">
              <div className="text-sm font-medium text-on-surface-variant">© 2026 CareerPulse.co</div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppLayout />
    </AuthProvider>
  );
}

export default App;