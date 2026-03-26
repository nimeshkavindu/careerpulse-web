// frontend/src/features/jobs/JobsPage.jsx
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getJobs } from './jobApi';

const JobsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Parse the URL to set initial filter state
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    location: searchParams.get('location') || '',
    type: searchParams.get('type') ? searchParams.get('type').split(',') : [],
    category: searchParams.get('category') ? searchParams.get('category').split(',') : []
  });

  // Whenever the URL changes, fetch the new data
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        // Pass the URL search parameters directly to the API
        const currentParams = Object.fromEntries([...searchParams]);
        const data = await getJobs(currentParams);
        setJobs(data);
      } catch (err) {
        console.error('Failed to fetch jobs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [searchParams]);

  // Handle Checkbox Changes (Type, Category)
  const handleCheckboxChange = (filterCategory, value) => {
    setFilters(prev => {
      const currentList = prev[filterCategory];
      const updatedList = currentList.includes(value)
        ? currentList.filter(item => item !== value) // Remove if already checked
        : [...currentList, value]; // Add if unchecked
      
      return { ...prev, [filterCategory]: updatedList };
    });
  };

  // Handle Text Input Changes
  const handleInputChange = (e) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Apply filters by pushing them to the URL
  const applyFilters = () => {
    const newParams = new URLSearchParams();
    if (filters.keyword) newParams.set('keyword', filters.keyword);
    if (filters.location) newParams.set('location', filters.location);
    if (filters.type.length > 0) newParams.set('type', filters.type.join(','));
    if (filters.category.length > 0) newParams.set('category', filters.category.join(','));
    
    setSearchParams(newParams);
  };

  // Reset all filters
  const resetFilters = () => {
    setFilters({ keyword: '', location: '', type: [], category: [] });
    setSearchParams(new URLSearchParams());
  };

  return (
    <main className="pt-20">
      <section className="bg-surface-container-low py-12 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-2">All Active Job Openings</h1>
          <p className="text-on-surface-variant max-w-2xl text-lg">
            Discover your next career milestone among thousands of curated opportunities from industry leaders.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row gap-12">
        
        {/* Left Column: Interactive Filters */}
        <aside className="w-full md:w-1/4 space-y-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-on-surface">Filter Results</h2>
            <button onClick={resetFilters} className="text-primary text-sm font-medium hover:underline">Reset Filters</button>
          </div>

          {/* Keyword & Location Search inside Sidebar */}
          <div className="space-y-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-sm">search</span>
              <input name="keyword" value={filters.keyword} onChange={handleInputChange} className="w-full bg-surface-container-high border border-outline-variant/30 px-10 py-2.5 rounded-lg text-sm focus:border-primary focus:outline-none" placeholder="Keywords / Job Title" type="text"/>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-sm">location_on</span>
              <input name="location" value={filters.location} onChange={handleInputChange} className="w-full bg-surface-container-high border border-outline-variant/30 px-10 py-2.5 rounded-lg text-sm focus:border-primary focus:outline-none" placeholder="City or Remote" type="text"/>
            </div>
            <button onClick={applyFilters} className="w-full bg-primary text-white py-2.5 rounded-lg font-bold text-sm hover:opacity-90 transition-all">
              Apply Search
            </button>
          </div>

          {/* Job Type Filter */}
          <div className="space-y-4 pt-4 border-t border-outline-variant/20">
            <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">Job Type</h3>
            <div className="space-y-3">
              {['Full-Time', 'Part-Time', 'Casual', 'Contract'].map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={filters.type.includes(type)}
                    onChange={() => {
                      handleCheckboxChange('type', type);
                      applyFilters(); // Auto-apply on checkbox click
                    }}
                    className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary accent-primary" 
                  />
                  <span className="text-base text-on-surface-variant group-hover:text-on-surface">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-4 pt-4 border-t border-outline-variant/20">
            <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">Category</h3>
            <div className="space-y-3">
              {['Design', 'Engineering', 'Marketing', 'Product Management'].map((category) => (
                <label key={category} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={filters.category.includes(category)}
                    onChange={() => {
                      handleCheckboxChange('category', category);
                      applyFilters(); // Auto-apply on checkbox click
                    }}
                    className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary accent-primary" 
                  />
                  <span className="text-base text-on-surface-variant group-hover:text-on-surface">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Salary Range (UI Element Only for MVP) */}
          <div className="space-y-4 pt-4 border-t border-outline-variant/20">
            <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">Salary Range</h3>
            <input type="range" className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" />
            <div className="flex justify-between text-sm text-on-surface-variant">
              <span>$40k</span>
              <span>$200k+</span>
            </div>
          </div>
        </aside>

        {/* Right Column: Dynamic Job List */}
        <section className="w-full md:w-3/4 space-y-6">
          {loading ? (
            <div className="text-center py-20 text-on-surface-variant">Searching database...</div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-20 bg-surface-container-low rounded-xl border border-outline-variant/20">
              <span className="material-symbols-outlined text-4xl text-outline mb-4">search_off</span>
              <h3 className="text-xl font-bold text-on-surface mb-2">No roles found</h3>
              <p className="text-on-surface-variant">Try adjusting your filters or search terms.</p>
              <button onClick={resetFilters} className="mt-4 text-primary font-bold hover:underline">Clear all filters</button>
            </div>
          ) : (
            jobs.map((job) => (
              <Link to={`/jobs/${job._id}`} key={job._id} className="bg-surface-container-lowest p-6 rounded-xl hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] transition-all duration-300 border border-transparent hover:border-outline-variant/20 flex flex-col sm:flex-row items-start justify-between gap-6 group relative block">
                <div className="flex gap-6 items-start flex-1">
                  <div className="w-16 h-16 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0 overflow-hidden text-2xl font-black text-slate-400">
                    {job.company.charAt(0)}
                  </div>
                  <div className="space-y-1">
                    
                    {/* UPDATED: Title, Job Type, AND Salary Pill */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">{job.title}</h3>
                      <span className="bg-primary-container/10 text-primary text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-primary/20">
                        {job.type}
                      </span>
                      {/* New Salary Pill dynamically checking the schema fields */}
                      {(job.salaryMin || job.salaryRange) && (
                        <span className="bg-surface-container-highest text-on-surface-variant text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-outline-variant/20">
                          {job.salaryType === 'Range' && job.salaryMax ? `${job.salaryMin} - ${job.salaryMax}` : (job.salaryMin || job.salaryRange)}
                        </span>
                      )}
                    </div>
                    {/* END UPDATED BLOCK */}

                    <p className="text-base font-semibold text-on-surface-variant">
                      {job.company} • <span className="font-normal">{job.location}</span>
                    </p>
                    <p className="text-base text-on-surface-variant line-clamp-2 pt-2 leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 w-full sm:w-auto shrink-0 self-stretch">
                  <button className="p-2 text-outline-variant hover:text-secondary-container transition-colors">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>favorite</span>
                  </button>
                  <button className="bg-primary text-white px-6 py-2.5 rounded-full font-bold text-sm hover:opacity-90 transition-all active:scale-95">
                    View Role
                  </button>
                </div>
              </Link>
            ))
          )}
        </section>
      </div>
    </main>
  );
};

export default JobsPage;