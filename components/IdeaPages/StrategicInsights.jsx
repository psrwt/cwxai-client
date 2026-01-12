// StrategicInsights.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReportSection from '@/components/ReportSection';
import { useTheme } from '@/context/ThemeContext';

import SWOT from '../ReportCustoms/StrategicInsights/SWOT';
import VRIO from '../ReportCustoms/StrategicInsights/VRIO';
import PESTELCATWOE from '../ReportCustoms/StrategicInsights/PESTELCATWOE';
import PORTER from '../ReportCustoms/StrategicInsights/PORTER';
import SourcesModal from '../ReportCustoms/SourcesModal';
import UpgradeModal from '../UpgradeReport';

const StrategicInsights = ({ finalReport: propFinalReport, accessLevel, renderJsonTemplate }) => {
  const { ventureSlug } = useParams();
  const [finalReport, setFinalReport] = useState(propFinalReport);
  const { theme } = useTheme();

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

  // Define a mapping of section keys to desired layout types.

  const StrategicInsightsData = finalReport.strategic_insights;

  const [sourcesModalOpen, setSourcesModalOpen] = useState(false);
  const [currentSources, setCurrentSources] = useState([]);

  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const toggleUpgradeModal = () => setUpgradeModalOpen((v) => !v);


  const onShowSources = (sectionKey) => {
    if (accessLevel === "paid") {
      const sources = StrategicInsightsData.sources[sectionKey] || [];
      setCurrentSources(sources);
      setSourcesModalOpen(true);
    }
    else {
      setUpgradeModalOpen(true)
    }

  };

  // Define a mapping of section keys to desired layout types.
  const sectionLayouts = {
    swot_analysis: "split",       // split layout (grid)
    vrio_analysis: "single",      // single layout (no grid)
    pestel_analysis: "split",
    porters_five_forces: "split",
    catwoe_analysis: "split",
  };

  const keys = [
    'swot_analysis',
    'vrio_analysis',
    'pestel_analysis',
    'porters_five_forces',
    'catwoe_analysis',
  ];

  return (
    <div className="p-4">
      <h2
        style={{ fontFamily: "'Acme', sans-serif" }}
        className={`text-xl md:text-3xl font-bold ${theme === "light" ? "text-black" : "text-white"}`}
      >
        Strategic Insights
      </h2>

      {finalReport ? (
        <>
          {
            renderJsonTemplate ?
              <>
                {StrategicInsightsData.subsections.map((subsection) => (
                  <div key={StrategicInsightsData.id} className="my-5 md:my-1">

                    <section>

                      {/* swot analysis */}
                      <SWOT data={subsection.swot_analysis} onShowSources={onShowSources} />

                      {/* vrio analysis */}
                      <VRIO data={subsection.vrio_analysis} onShowSources={onShowSources} />

                      {/* pestel analysis */}
                      <PESTELCATWOE data={subsection.pestel_analysis} onShowSources={onShowSources} title="pestel_analysis" />

                      {/* porter analysis */}
                      <PORTER data={subsection.porter_analysis} onShowSources={onShowSources} />

                      {/* catwoe analysis */}
                      <PESTELCATWOE data={subsection.catwoe_analysis} onShowSources={onShowSources} title="catwoe_analysis" />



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
              </>
              :
              <>
                <div className="grid grid-cols-1 gap-4">
                  {keys.map((key) => (
                    <div key={key} className={`border border-gray-300 p-4 rounded-lg ${theme === "light" ? "text-black" : "text-white"}`}>
                      <ReportSection
                        title={key.replace(/_/g, ' ').toUpperCase()}
                        text={finalReport[key]}
                        layout={sectionLayouts[key]}  // Pass the layout type for each section.
                        accessLevel={accessLevel}
                      />
                    </div>
                  ))}
                </div>
              </>
          }

        </>
      ) : (
        <p className="mt-4 text-gray-500">No report generated yet.</p>
      )}
    </div>

  );
};

export default StrategicInsights;
