import { useState } from 'react';
import Step1 from './FormComponents/Step1';
import Step2 from './FormComponents/Step2';
import Step3 from './FormComponents/Step3';
import Step4 from './FormComponents/Step4';
import Step5 from './FormComponents/Step5';
import ProgressBar from './FormComponents/ProgressBar';
import { useTheme } from '@/context/ThemeContext';

export default function UserDataForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  const { theme } = useTheme();

  const handleNext = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

const handleSubmit = async (step5Data) => {
  const finalData = { ...formData, ...step5Data };
  console.log('Form submitted!', finalData);

  const token = localStorage.getItem('token'); // adjust this if you store it differently

  try {
    // 1. Save user data and update the true flag as well at the same time 
    const res1 = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/user-data/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(finalData),
    });

    if (!res1.ok) {
      throw new Error('Failed to save user data');
    }

    console.log('User data saved successfully!', finalData);

    // 2. Update form filled status
    // const res2 = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/user-data/user/form-filled-update`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `Bearer ${token}`,
    //   },
    //   body: JSON.stringify({ formFilled: true }),
    // });

    // console.log('Form filled status updated successfully!', res2);

    // if (!res2.ok) {
    //   throw new Error('Failed to update form filled status');
    // }

    // 3. Wait 2 seconds
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  } catch (error) {
    console.error('Submission error:', error);
    // Optionally show error feedback to the user
  }
};


  const steps = [
    <Step1 onNext={handleNext} data={formData} />,
    <Step2 onNext={handleNext} onBack={handleBack} data={formData} />,
    <Step3 onNext={handleNext} onBack={handleBack} data={formData} />,
    <Step4 onNext={handleNext} onBack={handleBack} data={formData} />,
    <Step5 onBack={handleBack} data={formData} handleSubmit={handleSubmit} />
  ];

  return (
    <>
    {/* <div className="bg-black min-w-full items-center justify-center"> */}
    <div className={`min-h-screen min-w-full overflow-x-hidden flex flex-col items-center justify-center px-4 mt-10 mb-10 ` + (theme === 'dark' ? 'bg-[#060b14]' : 'bg-white')}>
      <ProgressBar currentStep={step} totalSteps={5} />

      {/* Glass Form Container */}
      <div className="relative z-10 w-full max-w-xl isolate bg-stone-950 rounded-xl">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-[-1] opacity-40 pointer-events-none overflow-hidden ">
          <div className="absolute -top-8 -left-16 w-80 h-80 bg-purple-500/20 rounded-full mix-blend-soft-light filter blur-3xl animate-blob"></div>
          <div className="absolute -top-12 -right-16 w-80 h-80 bg-fuchsia-500/20 rounded-full mix-blend-soft-light filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        {/* Glass Panel */}
        <div className="relative bg-purple-900/20 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-purple-900/20 rounded-2xl px-6 sm:px-8 py-10 min-h-[450px] transition-all duration-300 hover:shadow-purple-900/30 hover:border-white/20">
          {/* Glow effects */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-inset ring-white/5"></div>
          <div className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-br from-white/5 to-transparent opacity-20"></div>

          {/* Content */}
          <div className="relative space-y-6 text-purple-50">
            {steps[step - 1]}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(20px, -30px) scale(1.05); }
          66% { transform: translate(-15px, 15px) scale(0.95); }
        }
        .animate-blob {
          animation: blob 9s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>

    </>
  );
}
