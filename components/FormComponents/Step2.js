import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Step2 = ({ 
  formData = {}, 
  onNext = () => {}, 
  onBack = () => {} 
}) => {
  const [errors, setErrors] = useState({});
  const [currentData, setCurrentData] = useState(formData);
  
  // Validate form fields
  const validateForm = () => {
    let valid = true;
    let formErrors = {};
    
    if (!(currentData.goals && currentData.goals.length > 0)) {
      formErrors.goals = 'Please select at least one goal.';
      valid = false;
    }
    
    if (!currentData.currentFocus) {
      formErrors.currentFocus = 'Please select your current focus.';
      valid = false;
    }
    
    setErrors(formErrors);
    return valid;
  };

  const handleMultiChange = (e) => {
    const { value, checked } = e.target;
    const currentGoals = currentData.goals || [];
    const updated = checked 
      ? [...currentGoals, value] 
      : currentGoals.filter((g) => g !== value);
    
    const updatedData = { ...currentData, goals: updated };
    setCurrentData(updatedData);
  };

  const handleChange = (e) => {
    const updatedData = { ...currentData, [e.target.name]: e.target.value };
    setCurrentData(updatedData);
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext(currentData);
    }
  };

   const goalsList = [
    'Validate a startup idea',
    'Work on a hackathon project',
    'Conduct academic research',
    'Learn how to shape a business',
    'Create an investor-ready idea',
    'Explore what others are building',
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl text-purple-300/80 font-medium mb-6">Step 2: Goals & Expectations</h2>
      
      {/* Goals Selection */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Why are you using this platform?</label>
        <div className="grid gap-2.5">
          {goalsList.map((goal) => (
            <label 
              key={goal} 
              className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer"
            >
              <input
                type="checkbox"
                value={goal}
                checked={(currentData.goals || []).includes(goal)}
                onChange={handleMultiChange}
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
                {goal}
              </span>
            </label>
          ))}
        </div>
        {errors.goals && <p className="text-red-400/80 text-sm mt-2">{errors.goals}</p>}
      </div>

      {/* Current Focus Selection */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Current focus</label>
        <select
          name="currentFocus"
          value={currentData.currentFocus || ''}
          onChange={handleChange}
          className="w-full px-4 py-3.5 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 text-purple-50 transition-all duration-300 appearance-none"
        >
          <option value="" disabled className="bg-purple-900/50 text-purple-400">Select your current focus</option>
          {['Hackathon / Competition', 'Side project', 'Building a company', 'Academic work or thesis', 'Just learning'].map(option => (
            <option key={option} value={option} className="bg-purple-900/30 text-purple-100">{option}</option>
          ))}
        </select>
        {errors.currentFocus && <p className="text-red-400/80 text-sm mt-2">{errors.currentFocus}</p>}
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
          disabled={!(currentData.goals?.length > 0) || !currentData.currentFocus}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 text-purple-50 font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] border border-white/10 shadow-lg hover:shadow-purple-900/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

Step2.propTypes = {
  formData: PropTypes.shape({
    goals: PropTypes.arrayOf(PropTypes.string),
    currentFocus: PropTypes.string
  }),
  onNext: PropTypes.func,
  onBack: PropTypes.func
};

Step2.defaultProps = {
  formData: {},
  onNext: () => {},
  onBack: () => {}
};

export default Step2;