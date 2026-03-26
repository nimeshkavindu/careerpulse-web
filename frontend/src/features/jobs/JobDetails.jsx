// frontend/src/features/jobs/JobDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getJob, getJobs } from './jobApi';
import { useAuth } from '../auth/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  
  const [job, setJob] = useState(null);
  const [similarJobs, setSimilarJobs] = useState([]); // State for related jobs
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI Interactive States
  const [hasApplied, setHasApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const fetchJobAndRelated = async () => {
      setLoading(true);
      try {
        // 1. Fetch the main job details
        const currentJob = await getJob(id);
        setJob(currentJob);
        
        // Reset interactive states when the ID changes
        setHasApplied(false); 
        setIsSaved(false);

        // 2. Fetch similar jobs based on the category!
        if (currentJob.category) {
          // We pass the category to our search API
          const related = await getJobs({ category: currentJob.category });
          // Filter out the CURRENT job from the related list, and grab just the top 2
          const filteredRelated = related.filter(j => j._id !== currentJob._id).slice(0, 2);
          setSimilarJobs(filteredRelated);
        }
      } catch (err) {
        setError('Job not found or no longer available.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobAndRelated();
  }, [id]); // Re-run if the user clicks a similar job and the URL ID changes

  // Handler for the Apply Button
  const handleApply = () => {
    if (job.applicationUrl) {
      // If there's an external link, open it in a new tab
      window.open(job.applicationUrl, '_blank');
    } else {
      // Simulate an internal 1-click apply
      setHasApplied(true);
    }
  };

  if (loading) return <div className="text-center py-32 text-on-surface-variant font-medium text-lg">Loading opportunity details...</div>;
  if (error || !job) return <div className="text-center py-32 text-secondary-container font-bold text-lg">{error}</div>;

  return (
    <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <Link to="/jobs" className="flex items-center gap-2 text-primary font-bold hover:opacity-80 transition-opacity w-max">
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Back to all roles
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content (2/3) */}
        <section className="lg:w-2/3 space-y-12">
          {/* Job Header */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface leading-tight">{job.title}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center font-bold text-slate-500">
                    {job.company.charAt(0)}
                  </div>
                  <span className="text-primary-container font-bold text-lg">{job.company}</span>
                </div>
                <span className="text-on-surface-variant px-3 py-1 bg-surface-container-low rounded-full text-sm font-medium">
                  {job.location}
                </span>
              </div>
            </div>

            {/* Key Info Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-surface-container-low rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-container shadow-sm">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Salary Range</p>
                  <p className="font-bold text-on-surface">
                    {job.salaryType === 'Range' && job.salaryMax ? `${job.salaryMin} - ${job.salaryMax}` : (job.salaryMin || job.salaryRange || 'Competitive')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-container shadow-sm">
                  <span className="material-symbols-outlined">work</span>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Job Type</p>
                  <p className="font-bold text-on-surface">{job.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-container shadow-sm">
                  <span className="material-symbols-outlined">calendar_today</span>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Date Posted</p>
                  <p className="font-bold text-on-surface">Just now</p>
                </div>
              </div>
            </div>
          </div>

          {/* Job Description Content */}
          <div className="space-y-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-on-surface">Job Summary</h2>
              <p className="text-on-surface-variant leading-relaxed text-lg whitespace-pre-wrap">
                {job.description}
              </p>
            </section>

            {job.responsibilities && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-on-surface">Key Responsibilities</h2>
                <ul className="space-y-4">
                  {job.responsibilities.split('\n').filter(line => line.trim() !== '').map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-container mt-2.5 shrink-0"></span>
                      <span className="text-on-surface-variant leading-relaxed text-lg">{item.replace('•', '').trim()}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {job.qualifications && (
              <section className="space-y-4 pt-6">
                <h2 className="text-2xl font-bold tracking-tight text-on-surface">Required Qualifications</h2>
                <ul className="space-y-4">
                  {job.qualifications.split('\n').filter(line => line.trim() !== '').map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-container mt-2.5 shrink-0"></span>
                      <span className="text-on-surface-variant leading-relaxed text-lg">{item.replace('•', '').trim()}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </section>

        {/* Sidebar (1/3) */}
        <aside className="lg:w-1/3 space-y-8">
          {/* CTA Card */}
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_40px_60px_-15px_rgba(0,0,0,0.05)] sticky top-28 space-y-6 border border-outline-variant/10">
            <div className="space-y-4">
              
              {/* DYNAMIC APPLY BUTTON */}
              {user ? (
                <button 
                  onClick={handleApply}
                  disabled={hasApplied}
                  className={`w-full py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                    hasApplied 
                      ? 'bg-surface-container-high text-primary cursor-not-allowed border-2 border-primary/20' 
                      : 'bg-primary-container text-white hover:opacity-90 active:scale-95 transform shadow-lg shadow-primary-container/20'
                  }`}
                >
                  {hasApplied ? (
                    <><span className="material-symbols-outlined">check_circle</span> Application Sent</>
                  ) : job.applicationUrl ? (
                    <><span className="material-symbols-outlined">open_in_new</span> Apply Externally</>
                  ) : (
                    'Apply Now'
                  )}
                </button>
              ) : (
                <Link to="/login" className="w-full block text-center bg-surface-container-high border-2 border-primary-container text-primary-container py-4 rounded-full font-bold text-lg hover:bg-primary-container hover:text-white transition-all">
                  Log in to Apply
                </Link>
              )}

              {/* DYNAMIC SAVE BUTTON */}
              <button 
                onClick={() => setIsSaved(!isSaved)}
                className={`w-full py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2 ${
                  isSaved 
                    ? 'bg-primary-container/10 text-primary-container border-2 border-primary-container' 
                    : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}>bookmark</span>
                {isSaved ? 'Saved' : 'Save Job'}
              </button>

            </div>
            
            <div className="p-4 bg-primary-container/5 rounded-xl border border-primary-container/20">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-primary-container">verified_user</span>
                <p className="text-sm text-on-surface-variant leading-snug">
                  This employer typically responds within <span className="font-bold text-on-surface">24 hours</span>.
                </p>
              </div>
            </div>
          </div>

          {/* DYNAMIC SIMILAR JOBS WIDGET */}
          {similarJobs.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold tracking-tight text-on-surface">Similar Opportunities</h3>
              <div className="space-y-4">
                {similarJobs.map((similarJob) => (
                  <Link 
                    to={`/jobs/${similarJob._id}`} 
                    key={similarJob._id}
                    className="group block p-5 bg-surface-container-low hover:bg-surface-container-high rounded-xl transition-all cursor-pointer border border-transparent hover:border-outline-variant/20"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-highest shrink-0 flex items-center justify-center font-bold text-on-surface-variant">
                        {similarJob.company.charAt(0)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-on-surface group-hover:text-primary-container transition-colors line-clamp-1">{similarJob.title}</h4>
                        <p className="text-sm text-on-surface-variant">{similarJob.company}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
};

export default JobDetails;