// frontend/src/features/auth/LogIn.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from './authApi';
import { useAuth } from './AuthContext';

const LogIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth(); // Access our global login function

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userData = await loginUser({ email, password });
      login(userData); // Set the global state
      navigate('/'); // Go to home page
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center p-6 relative overflow-hidden min-h-screen bg-surface">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(at 0% 0%, rgba(20, 184, 166, 0.1) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(20, 184, 166, 0.15) 0px, transparent 50%)' }}></div>
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="z-10 w-full max-w-md relative">
        <section className="bg-surface-container-lowest rounded-xl shadow-[0_40px_60px_-15px_rgba(26,28,32,0.06)] p-8 md:p-12 relative overflow-hidden border border-outline-variant/10">
          <header className="mb-10 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-black tracking-tighter text-primary">CareerPulse</span>
              <h1 className="text-3xl font-bold tracking-tight text-on-surface mt-6">Welcome back.</h1>
              <p className="text-on-surface-variant text-sm mt-2">Precision-crafted career opportunities await.</p>
            </div>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-3 bg-secondary-container/10 text-secondary-container font-bold rounded text-center text-sm">{error}</div>}

            <div className="space-y-2 relative group">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="email">Email Address</label>
              <input required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-4 bg-surface-container-high border-none rounded-t-lg input-accent-border text-on-surface placeholder:text-outline-variant" id="email" placeholder="name@company.com" type="email" />
            </div>

            <div className="space-y-2 relative group">
              <div className="flex justify-between items-end ml-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant" htmlFor="password">Password</label>
                <button type="button" className="text-xs font-semibold text-primary hover:opacity-70 transition-opacity">Forgot your password?</button>
              </div>
              <div className="relative">
                <input required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-4 bg-surface-container-high border-none rounded-t-lg input-accent-border text-on-surface placeholder:text-outline-variant pr-12" id="password" placeholder="••••••••" type={showPassword ? "text" : "password"} />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors" type="button">
                  <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            <button disabled={loading} className="w-full bg-gradient-to-br from-primary to-primary-container text-white font-bold py-4 rounded-full shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 text-lg tracking-tight disabled:opacity-50" type="submit">
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Social Logins */}
          <div className="mt-10">
            <div className="relative flex items-center mb-8">
              <div className="flex-grow border-t border-outline-variant/30"></div>
              <span className="flex-shrink mx-4 text-xs font-medium text-on-surface-variant uppercase tracking-widest">Or continue with</span>
              <div class="flex-grow border-t border-outline-variant/30"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 px-4 py-3 border border-outline-variant/50 rounded-lg hover:bg-surface-container-low transition-colors duration-200 group">
                <span className="text-sm font-semibold text-on-surface">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 px-4 py-3 border border-outline-variant/50 rounded-lg hover:bg-surface-container-low transition-colors duration-200 group">
                <span className="text-sm font-semibold text-on-surface">LinkedIn</span>
              </button>
            </div>
          </div>

          <footer className="mt-12 text-center">
            <p className="text-on-surface-variant text-sm">
              New to CareerPulse? 
              <Link to="/signup" className="text-primary font-bold ml-1 hover:underline decoration-2 underline-offset-4 transition-all">Create an account</Link>
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
};

export default LogIn;