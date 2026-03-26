// frontend/src/features/auth/SignUp.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from './authApi';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: 'job-seeker', // Default state
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      // Send to backend (we don't need to send confirmPassword)
      await registerUser({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        accountType: formData.accountType
      });
      navigate('/'); // Redirect to home on success
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center px-6 py-24 md:py-32 relative overflow-hidden bg-surface">
      {/* Decorative Background Element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary-container rounded-full blur-[100px]"></div>
      </div>

      <div className="z-10 w-full max-w-xl">
        {/* CareerPulse Card */}
        <div className="bg-surface-container-lowest shadow-[0_40px_60px_-15px_rgba(26,28,32,0.06)] rounded-xl overflow-hidden border border-outline-variant/10">
          
          <div className="px-10 pt-12 pb-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-on-surface mb-2">Create your account.</h1>
            <p className="text-on-surface-variant text-sm">Join the elite network of precision-matched professionals.</p>
          </div>

          <form onSubmit={handleSubmit} className="px-10 pb-12 space-y-8">
            {error && <div className="p-3 bg-secondary-container/10 text-secondary-container font-bold rounded text-center text-sm">{error}</div>}

            {/* Account Type Selection (Segmented Control) */}
            <div className="bg-surface-container-low p-1.5 rounded-full flex items-center">
              <label className="flex-1 cursor-pointer group">
                <input type="radio" name="accountType" value="job-seeker" className="hidden peer" checked={formData.accountType === 'job-seeker'} onChange={handleChange} />
                <div className="py-3 text-center rounded-full text-sm font-semibold transition-all duration-200 peer-checked:bg-surface-container-lowest peer-checked:text-primary peer-checked:shadow-sm text-on-surface-variant group-hover:text-primary">
                  I'm looking for a job
                </div>
              </label>
              <label className="flex-1 cursor-pointer group">
                <input type="radio" name="accountType" value="employer" className="hidden peer" checked={formData.accountType === 'employer'} onChange={handleChange} />
                <div className="py-3 text-center rounded-full text-sm font-semibold transition-all duration-200 peer-checked:bg-surface-container-lowest peer-checked:text-primary peer-checked:shadow-sm text-on-surface-variant group-hover:text-primary">
                  I'm hiring
                </div>
              </label>
            </div>

            {/* Input Grid */}
            <div className="space-y-6">
              <div className="relative group">
                <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 ml-1">Full Name</label>
                <input required type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Johnathan Doe" className="w-full bg-surface-container-high px-4 py-3 rounded-t-lg input-accent-border text-on-surface placeholder:text-outline-variant" />
              </div>
              <div className="relative group">
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 ml-1">Email Address</label>
                <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="w-full bg-surface-container-high px-4 py-3 rounded-t-lg input-accent-border text-on-surface placeholder:text-outline-variant" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <label htmlFor="password" className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 ml-1">Password</label>
                  <input required type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" minLength="6" className="w-full bg-surface-container-high px-4 py-3 rounded-t-lg input-accent-border text-on-surface placeholder:text-outline-variant" />
                </div>
                <div className="relative group">
                  <label htmlFor="confirmPassword" className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 ml-1">Confirm Password</label>
                  <input required type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" className="w-full bg-surface-container-high px-4 py-3 rounded-t-lg input-accent-border text-on-surface placeholder:text-outline-variant" />
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <div className="flex items-center h-5">
                <input required type="checkbox" id="terms" className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/20 bg-surface-container-high cursor-pointer" />
              </div>
              <div className="text-sm">
                <label htmlFor="terms" className="text-on-surface-variant cursor-pointer">I agree to the <span className="text-primary font-semibold hover:underline decoration-primary underline-offset-4 transition-all">Terms of Service</span> and <span className="text-primary font-semibold hover:underline decoration-primary underline-offset-4 transition-all">Privacy Policy</span>.</label>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button disabled={loading} type="submit" className="w-full py-4 px-8 rounded-full bg-primary-container text-white font-bold text-lg shadow-lg shadow-primary-container/20 hover:opacity-90 active:scale-95 transition-all duration-200 disabled:opacity-50">
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </div>

            {/* Alternative Sign Up Divider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-surface-container-high"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-surface-container-lowest px-4 text-outline font-medium">Or sign up with</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-outline-variant/30 hover:bg-surface-container-low transition-colors duration-200 text-on-surface-variant font-semibold text-sm">
                Google
              </button>
              <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-outline-variant/30 hover:bg-surface-container-low transition-colors duration-200 text-on-surface-variant font-semibold text-sm">
                LinkedIn
              </button>
            </div>
          </form>

          {/* Card Footer */}
          <div className="bg-surface-container-low py-6 px-10 text-center">
            <p className="text-on-surface-variant text-sm font-medium">
              Already have an account? 
              <Link to="/login" className="text-primary font-bold ml-1 hover:underline decoration-primary underline-offset-4 transition-all">Log in.</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignUp;