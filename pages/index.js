import React, { useEffect, useState } from 'react';

import HeroSection from '@/components/Home/HeroSection';
import FaqSection from '@/components/Payments/faqsection';
import Footer from '@/components/Home/Footer';
import data from '@/Data/data';
import AutoSlider from '@/components/Home/AutoSlider';
import FeatureSection from '@/components/Home/FeatureSection';
import UserDataForm from '@/components/UserDataForm';
import FounderPainSection from '@/components/Home/FounderPainSection';
import WhatYouGetSection from '@/components/Home/WhatYouGetSection';
import HowItWorksSection from '@/components/Home/HowItWorksSection';
const Home = () => {
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/user-data/form-filled-check`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
        .then(res => res.json())
        .then(data => {
          console.log('Profile status:', data);
          if (!data.formFilled) setShowForm(true);
        })
        .catch(err => {
          console.error('Error fetching profile status:', err);
        });
    }
  }, []);

  // Only show form or the rest of the content
  if (showForm) {
    return <UserDataForm onClose={() => setShowForm(false)} />;
  }

  return (
    <>
      <HeroSection />
      <div>
        <AutoSlider />
      </div> 
      <FounderPainSection />
      <WhatYouGetSection />
      <HowItWorksSection />
      <FeatureSection />
      <div className='py-10 my-10 mx-5'>
        <FaqSection faqData={data.faqHomePage} />
      </div>
      <Footer />
    </>
  );
};

export default Home;
