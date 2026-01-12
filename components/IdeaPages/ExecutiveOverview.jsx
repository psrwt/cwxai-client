import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReportSection from '@/components/ReportSection';
import { useTheme } from '@/context/ThemeContext';

import FeasibilityScoreMetrics from '../ReportCustoms/ExecutiveOverview/FeasibilityScoreMetrics';
import { KeyInsights } from '../ReportCustoms/ExecutiveOverview/KeyInsights';
import { ProblemValidation } from '../ReportCustoms/ExecutiveOverview/ProblemValidation';
import MarketSizing from '../ReportCustoms/ExecutiveOverview/MarketSizing';
import TargetAudience from '../ReportCustoms/ExecutiveOverview/TargetAudience';
import IndustryInsights from '../ReportCustoms/ExecutiveOverview/IndustryInsights';
import SourcesModal from '../ReportCustoms/SourcesModal';
import UpgradeModal from '../UpgradeReport';

const ExecutiveOverview = ({ finalReport: propFinalReport, accessLevel, renderJsonTemplate }) => {
  const { ventureSlug } = useParams(); // ventureSlug will be "hello-boy-01-09-21"
  const [finalReport, setFinalReport] = useState(propFinalReport);
  const { theme } = useTheme();

  console.log("Access level:", accessLevel);
  console.log("json template render state:", renderJsonTemplate)

  useEffect(() => {
    if (!finalReport && ventureSlug) {
      const token = localStorage.getItem("token");
      console.log("function fired")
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

          console.log("here is report data: ", data)
        })
        .catch((err) => console.error(err));
    }
  }, [finalReport, ventureSlug]);

  const ExecutiveOverviewData = finalReport.executive_overview;
  
  const [sourcesModalOpen, setSourcesModalOpen] = useState(false);
  const [currentSources, setCurrentSources] = useState([]);

  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const toggleUpgradeModal = () => setUpgradeModalOpen((v) => !v);

  
  const onShowSources = (sectionKey) => {
    if(accessLevel==="paid"){
      const sources = ExecutiveOverviewData.sources[sectionKey] || [];
      setCurrentSources(sources);
      setSourcesModalOpen(true);
    }
    else{
      setUpgradeModalOpen(true)
    }
    
  };
  
  
  const keys = [
    'executive_summary',
    'problem_validation',
    'market_analysis',
    'industry_insights',
    'market_size_estimation',
  ];
  // Define a mapping of section keys to desired layout types.
  const sectionLayouts = {
    problem_validation: "split",       // split layout (grid)
    vrio_analysis: "single",      // single layout (no grid)
    pestel_analysis: "single",
    porters_five_forces: "split",
    catwoe_analysis: "single",
  };


  return (
    <div className="p-4">
      <h2 style={{ fontFamily: "'Acme', sans-serif" }} className={` text-xl md:text-3xl font-bold ${theme === "light" ? "text-black" : "text-white"}`}>Executive Overview</h2>
      {
        finalReport ? (
          <>
            {
              renderJsonTemplate ?
                <>
                  {
                    ExecutiveOverviewData.subsections.map((subsection) => (
                      <div key={ExecutiveOverviewData.id} className="my-5 md:my-1">


                        <section>

                          <div className="flex flex-col md:flex-row gap-6">
                            {/* description */}
                            <div className="md:flex-1 flex items-center justify-center text-sm md:text-base">
                              <p className={`border p-4 rounded-3xl 
                      ${theme === "light"
                                  ? "text-black border-gray-200 bg-gray-50"
                                  : "text-white border-zinc-700"}`}>
                                {subsection.overview}
                              </p>
                            </div>

                            {/* feasibility_score metrics */}
                            <div className="">
                              <FeasibilityScoreMetrics
                                metrics={subsection.feasibility_metrics.metrics}
                                feasibilityScore={subsection.feasibility_metrics.feasibility_score}
                              />
                            </div>
                          </div>

                          {/* key insights  */}
                          <KeyInsights
                            data={subsection.key_insights}
                            onShowSources={onShowSources}
                          />


                          {/* Problem validation */}
                          <ProblemValidation data={subsection.problem_validation}
                            onShowSources={onShowSources}
                          />

                          {/* TAM/SAM/SOM */}
                          <MarketSizing data={subsection.market_size_estimation}
                            onShowSources={onShowSources}
                          />

                          {/* Target Audience */}
                          <TargetAudience data={subsection.target_audience}
                            onShowSources={onShowSources}
                          />

                          {/* IndustryInsights */}
                          <IndustryInsights data={subsection.industry_insights}
                            onShowSources={onShowSources}
                          />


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
                    ))
                  }
                </> :
                <>
                  <div className="grid grid-cols-1 gap-4">
                    {keys.map((key) => (
                      <div key={key} className={`border border-gray-300 p-4 rounded-lg ${theme === "light" ? "text-black" : "text-white"}`}>
                        <ReportSection
                          title={key.replace(/_/g, ' ').toUpperCase()}
                          text={finalReport[key]}
                          layout={sectionLayouts[key]}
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

export default ExecutiveOverview;

