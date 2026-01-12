import React, { useState } from 'react';
import NewIdeaForm from '@/components/NewIdeaForm';
import IdeasLayout from '@/components/IdeasLayout';
import { useRouter } from 'next/router';

const NewIdeaPage = () => {
  const router = useRouter();
  const [ventures, setVentures] = useState([]);
  const [selectedVenture, setSelectedVenture] = useState(null);
  const [finalReport, setFinalReport] = useState(null);

  // When a new venture is created, update the ventures state and selected venture.
  const handleVentureCreated = (newVenture) => {
    setVentures((prevVentures) => [...prevVentures, newVenture]);
    setSelectedVenture(newVenture);
  };

  // When the final report is generated, update the report state 
  // and navigate to the Executive-Overview page using selectedVenture.slug.
  const handleFinalReportGenerated = (report) => {
    setFinalReport(report);
    console.log("Generated Report:", report);
    console.log("Selected venture:", selectedVenture);
    if (selectedVenture && selectedVenture.slug) {
      router.push(`/ideas/${selectedVenture.slug}/Executive-Overview`);
    } else {
      console.error("Selected venture data is missing or slug not available.");
    }
  };

  const handleClearSelectedVenture = () => {
    router.push("/ideas");
  };

  const handleCreateNewVenture = () => {
    router.push("/ideas/new");
  };

  return (
    <IdeasLayout
      selectedVenture={selectedVenture}
      ventures={ventures}
      finalReportGenerated={Boolean(finalReport)}
      onClearSelectedVenture={handleClearSelectedVenture}
      onCreateNewVenture={handleCreateNewVenture}
    >
      <NewIdeaForm
        onVentureCreated={handleVentureCreated}
        onFinalReportGenerated={handleFinalReportGenerated}
      />
    </IdeasLayout>
  );
};

export default NewIdeaPage;
