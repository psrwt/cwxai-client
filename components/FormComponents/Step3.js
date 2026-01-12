import React, { useState, useEffect } from 'react';

const Step3 = ({ onNext, onBack, data }) => {
  const [localData, setLocalData] = useState({
    audience: [],
    domains: [],
    ...data,  // Initialize with the incoming data if provided
  });
  const [errors, setErrors] = useState({});

  // Validation logic
  const validateForm = () => {
    let valid = true;
    let formErrors = {};

    if (!(localData.audience && localData.audience.length > 0)) {
      formErrors.audience = 'Please select at least one audience.';
      valid = false;
    }

    if (!(localData.domains && localData.domains.length > 0)) {
      formErrors.domains = 'Please select at least one domain.';
      valid = false;
    }

    setErrors(formErrors);
    return valid;
  };

  // Handle audience and domains checkbox changes
  const handleChangeList = (field, value, checked) => {
    const updated = checked
      ? [...(localData[field] || []), value]  // Ensure it's an array even if it's empty
      : (localData[field] || []).filter((v) => v !== value);  // Ensure it's an array

    setLocalData({ ...localData, [field]: updated });
  };

  // Handle "Next" button click
  const handleNext = () => {
    if (validateForm()) {
      onNext(localData);
    }
  };

  const audience = localData.audience || [];
  const domains = localData.domains || [];

  useEffect(() => {
    setLocalData(data);  // Sync local state with data prop if needed
  }, [data]);

 
  return (
    <div className="space-y-8">
      <h2 className="text-2xl text-purple-300/80 font-medium mb-6"> Step 3: Idea Context</h2>

      {/* Audience Selection */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Who do you want to build for?</label>
        <div className="grid gap-2.5">
          {['Students', 'Local businesses', 'NGOs / Government', 'Enterprises', 'Online consumers', 'No specific audience yet'].map((aud) => (
            <label 
              key={aud} 
              className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer"
            >
              <input
                type="checkbox"
                value={aud}
                checked={audience.includes(aud)}
                onChange={(e) => handleChangeList('audience', aud, e.target.checked)}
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
                {aud}
              </span>
            </label>
          ))}
        </div>
        {errors.audience && <p className="text-red-400/80 text-sm mt-2">{errors.audience}</p>}
      </div>

      {/* Domains Selection */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Domains that excite you:</label>
        <div className="grid gap-2.5">
          {['EdTech', 'FinTech', 'HealthTech', 'AI / ML', 'Web3', 'GreenTech / Climate', 'Social Impact', 'Cybersecurity'].map((domain) => (
            <label 
              key={domain} 
              className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer"
            >
              <input
                type="checkbox"
                value={domain}
                checked={domains.includes(domain)}
                onChange={(e) => handleChangeList('domains', domain, e.target.checked)}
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
                {domain}
              </span>
            </label>
          ))}
        </div>
        {errors.domains && <p className="text-red-400/80 text-sm mt-2">{errors.domains}</p>}
      </div>

      {/* Other Domains Input */}
      <div className="space-y-5">
        <input
          type="text"
          placeholder="Other domains (optional)"
          value={localData.otherDomain || ''}
          onChange={(e) => setLocalData({ ...localData, otherDomain: e.target.value })}
          className="w-full px-4 py-3.5 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 placeholder-purple-400/50 text-purple-50 transition-all duration-300 shadow-inner"
        />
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
          disabled={!(audience.length > 0) || !(domains.length > 0)}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 text-purple-50 font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] border border-white/10 shadow-lg hover:shadow-purple-900/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default Step3;
