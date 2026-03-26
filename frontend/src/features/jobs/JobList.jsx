// frontend/src/features/jobs/JobList.jsx
import { useState, useEffect } from 'react';
import { getJobs } from './jobApi';
import { Link } from 'react-router-dom';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobs();
        setJobs(data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch jobs', err);
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <div className="text-center py-24 text-on-surface-variant">Loading curated opportunities...</div>;

  return (
    <section className="bg-surface-container-lowest py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-on-surface">Featured Job Openings</h2>
            <div className="h-1.5 w-20 bg-primary-container mt-4 rounded-full"></div>
          </div>
          <button className="text-primary-container font-bold hover:underline underline-offset-8 text-left">Explore All Roles</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <Link to={`/jobs/${job._id}`} key={job._id} className="block group bg-surface-container-low rounded-xl p-8 transition-all hover:bg-surface-container-high hover:-translate-y-2 border border-transparent hover:border-outline-variant/20 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-sm overflow-hidden text-2xl font-black text-slate-300">
                  {/* Placeholder for company logo based on first letter */}
                  {job.company.charAt(0)} 
                </div>
                {/* Simulated "New" badge for the first item as an example */}
                {jobs.indexOf(job) === 0 && (
                  <span className="px-3 py-1 bg-secondary-container/10 text-secondary-container text-xs font-bold rounded-full uppercase tracking-widest relative overflow-hidden">
                    New Post
                    <span className="absolute inset-0 bg-secondary-container animate-pulse opacity-10"></span>
                  </span>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-primary-container transition-colors">{job.title}</h3>
              
              <div className="flex items-center gap-2 text-on-surface-variant text-sm font-medium mb-4">
                <span>{job.company}</span>
                <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {job.location}
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-xs font-bold rounded-md">{job.type}</span>
                {(job.salaryMin || job.salaryRange) && (
                    <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-xs font-bold rounded-md">
                    {job.salaryType === 'Range' && job.salaryMax ? `${job.salaryMin} - ${job.salaryMax}` : (job.salaryMin || job.salaryRange)}
                    </span>
                )}
                </div>

              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 line-clamp-2 flex-grow">
                {job.description}
              </p>

              <button className="flex items-center gap-2 text-primary-container font-bold text-sm mt-auto">
                View Details
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobList;