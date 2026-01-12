export default function Step1({ onNext, data }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const formData = Object.fromEntries(form.entries());
    onNext(formData);
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl text-purple-300/80 font-medium mb-6"> Step 1: Personal Information</h2>
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Full Name */}
      <div className="group">
        <label className="block mb-3 text-purple-300/80 font-medium">Full Name</label>
        <input 
          name="fullName" 
          required 
          defaultValue={data.fullName || ''} 
          className="w-full px-4 py-3.5 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 placeholder-purple-400/50 text-purple-50 transition-all duration-300 shadow-inner"
          placeholder="Enter your full name"
        />
      </div>

      {/* Email */}
      <div className="group">
        <label className="block mb-3 text-purple-300/80 font-medium">Email</label>
        <input 
          name="email" 
          type="email" 
          required 
          defaultValue={data.email || ''}
          className="w-full px-4 py-3.5 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 placeholder-purple-400/50 text-purple-50 transition-all duration-300 shadow-inner"
          placeholder="your.email@domain.com"
        />
      </div>

      {/* Country / Region */}
      <div className="group">
        <label className="block mb-3 text-purple-300/80 font-medium">Country / Region</label>
        <select 
          name="country" 
          required 
          defaultValue={data.country || ''} 
          className="w-full px-4 py-3.5 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 text-purple-50 transition-all duration-300 appearance-none"
        >
          <option value="" disabled className="bg-purple-900/50 text-purple-400">Select your country</option>
          {['India', 'USA', 'UK', 'Canada', 'Australia', 'Germany'].map(country => (
            <option key={country} value={country} className="bg-purple-900/30 text-purple-100">{country}</option>
          ))}
        </select>
      </div>

      {/* Role Selection */}
      <div className="space-y-4">
        <label className="block mb-3 text-purple-300/80 font-medium">What best describes you?</label>
        <div className="grid gap-2.5">
          {['Student', 'Hackathon participant', 'First-time Founder', 'Product Builder', 'Startup Enthusiast', 'Researcher / Academic', 'Just exploring'].map((label) => (
            <label key={label} className="flex items-center space-x-3 p-3 bg-black/20 border border-white/10 rounded-lg hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
              <input
                type="radio"
                name="role"
                value={label}
                required
                defaultChecked={data.role === label}
                className="hidden peer"
              />
              <div className="w-5 h-5 border-2 border-white/20 rounded-full peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-purple-500 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-300" />
              </div>
              <span className="text-purple-100/90 peer-checked:text-purple-300 transition-colors duration-300">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div className="space-y-4">
        <label className="block mb-3 text-purple-300/80 font-medium">Experience with startup/business ideas</label>
        <div className="grid gap-2.5">
          {['None yet (learning phase)', 'Beginner (0–1 years)', 'Intermediate (2–4 years)', 'Experienced (5+ years)'].map((label) => (
            <label key={label} className="flex items-center space-x-3 p-3 bg-black/20 border border-white/10 rounded-lg hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
              <input
                type="radio"
                name="experience"
                value={label}
                required
                defaultChecked={data.experience === label}
                className="hidden peer"
              />
              <div className="w-5 h-5 border-2 border-white/20 rounded-full peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-purple-500 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-300" />
              </div>
              <span className="text-purple-100/90 peer-checked:text-purple-300 transition-colors duration-300">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button 
        type="submit" 
        className="w-full py-4 bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 hover:from-purple-600 hover:to-fuchsia-600 text-purple-50 font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] border border-white/10 shadow-2xl hover:shadow-purple-900/40 group"
      >
        <span className="group-hover:translate-x-1 transition-transform duration-300">Continue →</span>
      </button>
    </form>
    </div>
  );
}