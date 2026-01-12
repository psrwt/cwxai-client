import React, { useState } from 'react';

const Step5 = ({ onBack, handleSubmit, data }) => {
  const [localData, setLocalData] = useState(data);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    let valid = true;
    let formErrors = {};

    if (!localData.challenge?.trim()) {
      formErrors.challenge = 'Please describe your biggest challenge.';
      valid = false;
    }

    if (!localData.highlight) {
      formErrors.highlight = 'Please select if we can highlight your journey or idea.';
      valid = false;
    }

    if (!localData.consent) {
      formErrors.consent = 'You must agree to receive personalized reports and updates.';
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

  const handleConsentChange = (e) => {
    setLocalData({ ...localData, consent: e.target.checked });
  };

   const handleFinalSubmit = () => {
    if (validateForm()) {
      handleSubmit(localData);
      console.log('Form submitted!', localData);
      setShowSuccess(true);
    }
  };

  if (showSuccess) {
    return (
      <div className="text-center space-y-8 animate-fadeInUp">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-soft-light filter blur-3xl animate-blob"></div>
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-fuchsia-500/20 rounded-full mix-blend-soft-light filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        {/* Success Content */}
        <div className="relative z-10 inline-block bg-purple-900/20 backdrop-blur-2xl p-8 rounded-2xl border border-white/10 shadow-2xl shadow-purple-900/30">
          {/* Confetti icon */}
          <div className="mb-6 text-7xl animate-bounce">🎉</div>
          
          <h2 className="text-3xl text-purple-300/90 font-bold mb-4">
            Congratulations!
          </h2>
          
          <p className="text-purple-100/80 text-lg max-w-md mx-auto mb-8">
            Your journey has been successfully submitted. Get ready for personalized insights!
          </p>

          {/* Decorative elements */}
          <div className="flex justify-center space-x-2 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-purple-500/50 rounded-full animate-pulse" 
                   style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>

          <p className="text-sm text-purple-400/60">
            You'll receive your first insights within 24 hours
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl text-purple-300/80 font-medium mb-6"> Step 5: Personal Touch & Consent</h2>

      {/* Challenge Textarea */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">What’s your biggest challenge while building or validating an idea?</label>
        <textarea
          name="challenge"
          value={localData.challenge || ''}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3.5 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 placeholder-purple-400/50 text-purple-50 transition-all duration-300"
          placeholder="Describe your main obstacles or difficulties..."
        />
        {errors.challenge && <p className="text-red-400/80 text-sm mt-2">{errors.challenge}</p>}
      </div>

      {/* Highlight Selection */}
      <div className="space-y-5">
        <label className="block text-purple-300/80 font-medium">Can we highlight your journey or idea?</label>
        <div className="grid grid-cols-2 gap-3">
          {['Yes', 'No'].map((option) => (
            <label key={option} className="flex items-center space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
              <input
                type="radio"
                name="highlight"
                value={option}
                checked={localData.highlight === option}
                onChange={handleChange}
                className="hidden peer"
              />
              <div className="w-5 h-5 border-2 border-white/20 rounded-full peer-checked:border-purple-500 peer-checked:bg-purple-500/20 transition-all duration-300 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-purple-500 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-300" />
              </div>
              <span className="text-purple-100/90 peer-checked:text-purple-300 transition-colors duration-300">
                {option}
              </span>
            </label>
          ))}
        </div>
        {errors.highlight && <p className="text-red-400/80 text-sm mt-2">{errors.highlight}</p>}
      </div>

      {/* Consent Checkbox */}
      <div className="space-y-5">
        <label className="flex items-start space-x-3 p-3.5 bg-black/20 border border-white/10 rounded-xl hover:bg-purple-900/20 hover:border-purple-500/30 transition-all duration-300 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={localData.consent || false}
            onChange={handleConsentChange}
            className="hidden peer"
          />
          <div className="w-5 h-5 border-2 border-white/20 rounded-md peer-checked:border-purple-500 peer-checked:bg-purple-500/20 mt-1 transition-all duration-300 flex items-center justify-center">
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
            I agree to receive personalized reports and updates based on my inputs
          </span>
        </label>
        {errors.consent && <p className="text-red-400/80 text-sm mt-2 pl-3">{errors.consent}</p>}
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
          onClick={handleFinalSubmit}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 text-purple-50 font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] border border-white/10 shadow-lg hover:shadow-purple-900/40"
        >
          Submit Journey 🚀
        </button>
      </div>
    </div>
  );
};

export default Step5;