import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReportSection from '@/components/ReportSection';
import { useTheme } from '@/context/ThemeContext';

import RevenueFunding from '../ReportCustoms/Financials/RevenueFunding';
import CostStructure from '../ReportCustoms/Financials/CostStructure';
import SourcesModal from '../ReportCustoms/SourcesModal';
import UpgradeModal from '../UpgradeReport';

const Financials = ({ finalReport: propFinalReport, accessLevel, renderJsonTemplate }) => {
  const { ventureSlug } = useParams();
  const [finalReport, setFinalReport] = useState(propFinalReport);
  const { theme } = useTheme();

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

  const FinancialData = finalReport.financials;

  const [sourcesModalOpen, setSourcesModalOpen] = useState(false);
  const [currentSources, setCurrentSources] = useState([]);

  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const toggleUpgradeModal = () => setUpgradeModalOpen((v) => !v);

  const onShowSources = (sectionKey) => {
    if (accessLevel === "paid") {
      const sources = FinancialData.sources[sectionKey] || [];
      setCurrentSources(sources);
      setSourcesModalOpen(true);
    }
    else {
      setUpgradeModalOpen(true)
    }

  };

  const keys = ['finances'];

  return (
    <div className="p-4">
      <h2 style={{ fontFamily: "'Acme', sans-serif" }} className={` text-xl md:text-3xl font-bold ${theme === "light" ? "text-black" : "text-white"}`}>Financials</h2>
      {finalReport ? (
        <>
          {
            renderJsonTemplate ?
              <>
                {FinancialData.subsections.map((subsection) => (
                  <>

                    <RevenueFunding data={subsection.revenue_and_funding} />

                    <CostStructure data={subsection.cost_structure} onShowSources={onShowSources} />

                    <SourcesModal
                      isOpen={sourcesModalOpen}
                      onClose={() => setSourcesModalOpen(false)}
                      sources={currentSources}
                    />

                    <UpgradeModal
                      isOpen={isUpgradeModalOpen}
                      onClose={toggleUpgradeModal}
                    />

                  </>
                ))}
              </>
              :
              <>
                <div className="grid grid-cols-1 gap-4">
                  {keys.map((key) => (
                    <div key={key} className={`border border-gray-300 p-4 rounded-lg ${theme === "light" ? "text-black" : "text-white"}`}>
                      <ReportSection title={key.toUpperCase()} text={finalReport[key]} accessLevel={accessLevel} />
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

export default Financials;
