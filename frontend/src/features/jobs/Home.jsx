import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import JobList from './JobList';

const Home = () => {
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/jobs?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`);
    };
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-surface-container-low py-24 md:py-32 px-8 overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-on-surface mb-6 leading-tight">
              Find Your Next <br/> <span className="text-primary-container">Career Opportunity.</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant mb-12 leading-relaxed opacity-80">
              Join the most curated network of professionals and innovative companies. Precision-matched roles for your unique skill set.
            </p>
          </div>

          {/* Search Bar (Now wrapped in a <form>) */}
          <form onSubmit={handleSearch} className="bg-surface-container-lowest p-2 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-4xl border border-outline-variant/10">
            <div className="flex-1 flex items-center px-6 py-3 gap-3">
              <span className="material-symbols-outlined text-outline">search</span>
              <input 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full bg-transparent border-none focus:outline-none text-on-surface placeholder:text-outline/60 font-medium" 
                placeholder="Job Title / Keywords" 
                type="text"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-outline-variant/30"></div>
            <div className="flex-1 flex items-center px-6 py-3 gap-3">
              <span className="material-symbols-outlined text-outline">location_on</span>
              <input 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent border-none focus:outline-none text-on-surface placeholder:text-outline/60 font-medium" 
                placeholder="Location" 
                type="text"
              />
            </div>
            <button type="submit" className="bg-primary-container text-white hover:opacity-90 px-10 py-4 rounded-xl md:rounded-full font-bold transition-all active:scale-95">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Dynamic Featured Roles Component */}
      <JobList />

      {/* Community Impact Section */}
      <section className="bg-surface py-24 px-8 border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="flex flex-col items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight text-on-surface">Unmatched Trust</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Every company and role on CareerPulse is manually vetted. No spam, no ghosts—only real opportunities from verified employers.
              </p>
            </div>
            <div className="flex flex-col items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>distance</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight text-on-surface">Local Focus</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Hyper-local targeting ensures you find the best talent or the perfect role right in your neighborhood or within your preferred zone.
              </p>
            </div>
            <div className="flex flex-col items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>quick_reference_all</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight text-on-surface">Easy Connections</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Our "One-Tap Connect" removes the friction of endless forms. Share your profile and start the conversation in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;