import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReportSection from '@/components/ReportSection';
import { useTheme } from '@/context/ThemeContext';

import CompetitorAnalysis from '../ReportCustoms/CompetitiveLandscape/CompetitorAnalysis';
import Section2 from '../ReportCustoms/CompetitiveLandscape/Section2';
import SourcesModal from '../ReportCustoms/SourcesModal';
import UpgradeModal from '../UpgradeReport';

const CompetitiveLandscape = ({ finalReport: propFinalReport, accessLevel, renderJsonTemplate }) => {
  const { ventureSlug } = useParams();
  const [finalReport, setFinalReport] = useState(propFinalReport);

  const { theme } = useTheme();

  console.log(theme)
  console.log("Access level:", accessLevel);

  useEffect(() => {
    if (!finalReport && ventureSlug) {
      const token = localStorage.getItem("token");
      fetch(`${import.meta.env.VITE_BACKEND_URL}/chat/get-report/${ventureSlug}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch report");
          return res.json();
        })
        .then((data) => {
          setFinalReport(data.data.report_json_content.report);
        })
        .catch((err) => console.error(err));
    }
  }, [finalReport, ventureSlug]);
  
  const CompetitiveLandscapeData = finalReport.competitive_landscape;

  const [sourcesModalOpen, setSourcesModalOpen] = useState(false);
  const [currentSources, setCurrentSources] = useState([]);
  
  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const toggleUpgradeModal = () => setUpgradeModalOpen((v) => !v);

  const onShowSources = (sectionKey) => {
    if (accessLevel === "paid") {
      const sources = CompetitiveLandscapeData.sources[sectionKey] || [];
      setCurrentSources(sources);
      setSourcesModalOpen(true);
    }
    else {
      setUpgradeModalOpen(true)
    }

  };

  const keys = ['competitive_analysis', 'venture_insights', 'usp'];

  return (
    <div className="p-4">

      <h2
        style={{ fontFamily: "'Acme', sans-serif" }}
        className={`text-xl md:text-3xl font-bold ${theme === "light" ? "text-black" : "text-white"}`}
      >
        Competitive Landscape
      </h2>

      {finalReport ? (
        <>
          {renderJsonTemplate ?
            <>
              {CompetitiveLandscapeData.subsections.map((subsection) => (
                <div key={CompetitiveLandscapeData.id} className="my-5 md:my-1">
                  <section>
                    <CompetitorAnalysis data={subsection.competitor_analysis} onShowSources={onShowSources} />

                    <Section2 data={subsection} onShowSources={onShowSources} />
                  </section>

                  <SourcesModal
                    isOpen={sourcesModalOpen}
                    onClose={() => setSourcesModalOpen(false)}
                    sources={currentSources}
                  />

                  <UpgradeModal
                    isOpen={isUpgradeModalOpen}
                    onClose={toggleUpgradeModal}
                  />

                </div>

              ))}
            </> :
            <>
              <div className="grid grid-cols-1 gap-4">
                {keys.map((key) => (
                  <div key={key} className={`border border-gray-300 p-4 rounded-lg ${theme === "light" ? "text-black" : "text-white"}`}>
                    <ReportSection
                      title={key.replace(/_/g, ' ').toUpperCase()}
                      text={finalReport[key]}
                      accessLevel={accessLevel}
                    />
                  </div>
                ))}
              </div>
            </>
          }
        </>
      ) : (
        <p>No report generated yet.</p>
      )}
    </div>
  );
};

export default CompetitiveLandscape;
