// frontend/src/features/jobs/CreateJob.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from './jobApi';

const CreateJob = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Expanded state to match the new design
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-Time',
    category: 'Design',
    salaryType: 'Range',
    salaryMin: '',
    salaryMax: '',
    description: '',
    responsibilities: '',
    qualifications: '',
    recruiterEmail: '',
    applicationUrl: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Custom handler for the custom "Job Type" pill buttons
  const handleTypeChange = (type) => {
    setFormData({ ...formData, type });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createJob(formData);
      navigate('/jobs'); // Redirect to the jobs list after posting
    } catch (err) {
      setError('Failed to post job. Please ensure all required fields are filled.');
      setLoading(false);
    }
  };

  return (
    <main className="pt-32 pb-36 max-w-5xl mx-auto px-6">
      {/* Header Section */}
      <header className="mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-on-surface mb-4">Post Your Next Opportunity</h1>
        <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
          Fill out the details below to reach thousands of qualified professionals. Your listing will be featured in our curated job boards.
        </p>
      </header>

      {error && <div className="mb-8 p-4 bg-secondary-container/10 text-secondary-container font-bold rounded-lg border border-secondary-container/20">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Section 1: Job Basics */}
        <section className="bg-surface-container-low rounded-xl p-8 md:p-12 transition-all hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] border-l-4 border-primary">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary">work</span>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Job Basics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Job Title *</label>
              <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="e.g. Senior Product Designer" type="text" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Company Name *</label>
              <div className="flex gap-4">
                <input required name="company" value={formData.company} onChange={handleChange} className="flex-grow bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="Your Company" type="text" />
                <label className="cursor-pointer bg-surface-container-highest hover:bg-outline-variant/20 transition-all p-3 rounded-lg flex items-center justify-center border-2 border-dashed border-outline-variant text-on-surface-variant">
                  <input type="file" className="hidden" />
                  <span className="material-symbols-outlined">upload_file</span>
                </label>
              </div>
            </div>
            <div className="md:col-span-2 space-y-2 relative">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Location *</label>
              <div className="relative">
                <input required name="location" value={formData.location} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="City or Remote" type="text" />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant pointer-events-none">location_on</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Job Classification */}
        <section className="bg-surface-container-low rounded-xl p-8 md:p-12 transition-all hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary">category</span>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Job Classification</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Job Type</label>
              <div className="flex p-1 bg-surface-container-high rounded-full w-full">
                {['Full-Time', 'Casual', 'Part-Time'].map((type) => (
                  <button 
                    key={type}
                    type="button" 
                    onClick={() => handleTypeChange(type)}
                    className={`flex-1 py-2 px-4 rounded-full text-sm font-bold transition-all ${formData.type === type ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container-highest'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none cursor-pointer">
                <option value="Design">Design</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Product Management">Product Management</option>
              </select>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Salary Type</label>
                <select name="salaryType" value={formData.salaryType} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none cursor-pointer">
                  <option value="Fixed">Fixed</option>
                  <option value="Range">Range</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Estimated Amount / Range</label>
                <div className="flex gap-4">
                  <input name="salaryMin" value={formData.salaryMin} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="$ Min" type="text" />
                  {formData.salaryType === 'Range' && (
                    <input name="salaryMax" value={formData.salaryMax} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="$ Max" type="text" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Job Description */}
        <section className="bg-surface-container-low rounded-xl p-8 md:p-12 transition-all hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary">description</span>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Job Description</h2>
          </div>
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Main Description *</label>
              <div className="w-full bg-surface-container-high rounded-lg min-h-[300px] border-none border-b-2 border-outline-variant focus-within:border-primary overflow-hidden transition-all">
                <div className="flex border-b border-outline-variant/50 p-2 gap-2 bg-surface-container-highest/50">
                  <button type="button" className="p-2 hover:bg-surface-container-highest rounded transition-all material-symbols-outlined text-on-surface-variant">format_bold</button>
                  <button type="button" className="p-2 hover:bg-surface-container-highest rounded transition-all material-symbols-outlined text-on-surface-variant">format_italic</button>
                  <button type="button" className="p-2 hover:bg-surface-container-highest rounded transition-all material-symbols-outlined text-on-surface-variant">format_list_bulleted</button>
                </div>
                <textarea required name="description" value={formData.description} onChange={handleChange} className="w-full bg-transparent border-none p-6 min-h-[250px] resize-none focus:outline-none text-on-surface" placeholder="Write about the role, the team, and what makes this position unique..."></textarea>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Responsibilities</label>
                <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none min-h-[150px]" placeholder="• Lead design workshops&#10;• Mentor junior designers"></textarea>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Qualifications</label>
                <textarea name="qualifications" value={formData.qualifications} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none min-h-[150px]" placeholder="• 5+ years experience&#10;• Mastery of Figma"></textarea>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact/Application */}
        <section className="bg-surface-container-low rounded-xl p-8 md:p-12 transition-all hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary">contact_mail</span>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Contact & Application</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Recruiter Email *</label>
              <input required name="recruiterEmail" value={formData.recruiterEmail} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="hiring@company.com" type="email" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Application URL (Optional)</label>
              <input name="applicationUrl" value={formData.applicationUrl} onChange={handleChange} className="w-full bg-surface-container-high border-none border-b-2 border-outline-variant px-4 py-3 rounded-t-lg transition-all focus:bg-surface-container-highest focus:border-primary focus:outline-none" placeholder="https://careers.company.com/apply" type="url" />
            </div>
          </div>
        </section>

        {/* Footer Actions Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-md z-40 border-t border-outline-variant/30">
          <div className="max-w-5xl mx-auto px-6 h-24 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <input type="checkbox" id="terms" required className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary accent-primary cursor-pointer" />
              <label htmlFor="terms" className="text-sm text-on-surface-variant cursor-pointer">I agree to the <span className="text-primary font-semibold hover:underline">Terms & Conditions</span></label>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button type="button" className="flex-1 md:flex-none px-8 py-3 rounded-full font-bold text-on-surface-variant hover:bg-surface-container-highest transition-all border border-outline-variant/50">Save Draft</button>
              <button type="submit" disabled={loading} className="flex-1 md:flex-none px-12 py-3 rounded-full font-bold bg-primary-container text-white shadow-lg shadow-primary-container/20 hover:opacity-90 active:scale-95 transition-all disabled:opacity-50">
                {loading ? 'Publishing...' : 'Publish Job'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
};

export default CreateJob;