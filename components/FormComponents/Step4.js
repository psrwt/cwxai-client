import React, { useState, useEffect } from 'react';

const Step4 = ({ onNext, onBack, data }) => {
  const [localData, setLocalData] = useState({
    reportFormat: data.reportFormat || '',
    contentStyle: data.contentStyle || '',
    newsletters: data.newsletters || [],
  });
  
  const [errors, setErrors] = useState({});

  // Validation logic for required fields
  const validateForm = () => {
    let valid = true;
    let formErrors = {};

    if (!localData.reportFormat) {
      formErrors.reportFormat = 'Please select a preferred report format.';
      valid = false;
    }

    if (!localData.contentStyle) {
      formErrors.contentStyle = 'Please select a preferred content style.';
      valid = false;
    }

    if (localData.newsletters.length === 0) {
      formErrors.newsletters = 'Please select at least one newsletter.';
      valid = false;
    }

    setErrors(formErrors);
    return valid;
  };

  const handleChange = (e) => {
    setLocalData({
      ...localData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNewsChange = (e) => {
    const { value, checked } = e.target;
    const updated = checked
      ? [...localData.newsletters, value]
      : localData.newsletters.filter((n) => n !== value);

    setLocalData({ ...localData, newsletters: updated });
  };

  // Handle "Next" button click
  const handleNext = () => {
    if (validateForm()) {
      onNext(localData);  // Pass the local data to the parent
    }
  };

 return (
    <div className="space-y-8">
      <h2 className="text-2xl text-purple-300/80 font-medium mb-6"> Step 4: Preferences</h2>

      {/* Report Format */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Preferred report format</label>
        <div className="grid gap-2.5">
          {['PDF (downloadable)', 'Interactive web report', 'Concise summary + full breakdown'].map((opt) => (
            <label key={opt} className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
              <input
                type="radio"
                name="reportFormat"
                value={opt}
                checked={localData.reportFormat === opt}
                onChange={handleChange}
                className="hidden peer"
              />
              <div className="w-5 h-5 border-2 border-white/20 rounded-full peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-purple-500 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-300" />
              </div>
              <span className="text-purple-100/90 peer-checked:text-purple-300 transition-colors duration-300">
                {opt}
              </span>
            </label>
          ))}
        </div>
        {errors.reportFormat && <p className="text-red-400/80 text-sm mt-2">{errors.reportFormat}</p>}
      </div>

      {/* Content Style */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Preferred content style</label>
        <div className="grid gap-2.5">
          {['Visual diagrams & infographics', 'Bullet points and concise data', 'Deep-dive explanations', 'Use-case based storytelling'].map((style) => (
            <label key={style} className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
              <input
                type="radio"
                name="contentStyle"
                value={style}
                checked={localData.contentStyle === style}
                onChange={handleChange}
                className="hidden peer"
              />
              <div className="w-5 h-5 border-2 border-white/20 rounded-full peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-purple-500 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-300" />
              </div>
              <span className="text-purple-100/90 peer-checked:text-purple-300 transition-colors duration-300">
                {style}
              </span>
            </label>
          ))}
        </div>
        {errors.contentStyle && <p className="text-red-400/80 text-sm mt-2">{errors.contentStyle}</p>}
      </div>

      {/* Newsletters */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Newsletters you'd love to receive</label>
        <div className="grid gap-2.5">
          {['Hackathon idea kits', 'Research-backed trends', 'Startup growth hacks', 'Tech stack recommendations', 'Investor tips & pitch help', 'Case studies of winning ideas'].map((news) => (
            <label key={news} className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
              <input
                type="checkbox"
                value={news}
                checked={localData.newsletters.includes(news)}
                onChange={handleNewsChange}
                className="hidden peer"
              />
              <div className="w-5 h-5 border-2 border-white/20 rounded-md peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 flex items-center justify-center">
                <svg 
                  className="w-3 h-3 text-purple-500 opacity-0 peer-checked:opacity-100 transition-opacity duration-300" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-purple-100/90 peer-checked:text-purple-300 transition-colors duration-300">
                {news}
              </span>
            </label>
          ))}
        </div>
        {errors.newsletters && <p className="text-red-400/80 text-sm mt-2">{errors.newsletters}</p>}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between gap-4 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="px-8 py-3.5 bg-transparent border border-white/20 text-purple-100/90 rounded-xl hover:bg-white/5 hover:border-white/30 transition-all duration-300"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!localData.reportFormat || !localData.contentStyle || localData.newsletters.length === 0}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 text-purple-50 font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] border border-white/10 shadow-lg hover:shadow-purple-900/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default Step4;