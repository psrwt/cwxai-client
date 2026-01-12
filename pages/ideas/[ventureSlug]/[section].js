import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { marked } from "marked";
import { motion, AnimatePresence } from "framer-motion";
import LoadingBar from "react-top-loading-bar"; // Import the loading bar
import IdeasLayout from "@/components/IdeasLayout";
import YourVentures from "@/components/YourVentures";
// import ExampleVentures from "@/components/ExampleVentures";
import {exampleIdeas} from "@/Data/example_ideas";

import HelpPage from "@/components/Help";
import ExecutiveOverview from "@/components/IdeaPages/ExecutiveOverview";
import StrategicInsights from "@/components/IdeaPages/StrategicInsights";
import CompetitiveLandscape from "@/components/IdeaPages/CompetitiveLandscape";
import StrategyAndPlanning from "@/components/IdeaPages/StrategyAndPlanning";
import ProductDevelopment from "@/components/IdeaPages/ProductDevelopment";
import Financials from "@/components/IdeaPages/Financials";
import MarketingAndCustomerAcquisition from "@/components/IdeaPages/MarketingAndCustomerAcquisition";
import Rag from "@/components/IdeaPages/Rag";

// Import the NewIdeaForm component
import NewIdeaForm from "@/components/NewIdeaForm";

const SECTION_COMPONENTS = {
  "Executive-Overview": ExecutiveOverview,
  "Strategic-Insights": StrategicInsights,
  "Competitive-Landscape": CompetitiveLandscape,
  "Strategy-and-Planning": StrategyAndPlanning,
  "Product-Development": ProductDevelopment,
  "Financials": Financials,
  "Marketing-and-Customer-Acquisition": MarketingAndCustomerAcquisition,
  "chat": Rag,
};

export default function Ideas() {
  const router = useRouter();
  const { ventureSlug, section } = router.query;

  const [ventures, setVentures] = useState([]);
  const [selectedVenture, setSelectedVenture] = useState(null);
  const [finalReport, setFinalReport] = useState(null);
  const [reportId, setReportId] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [accessLevel, setAccessLevel] = useState(null);

  const [renderJsonTemplate, setRenderJsonTemplate] = useState(false)


  // Create a ref for the top loading bar
  const loadingBarRef = useRef(null);

  // Set up route change events for the loading bar
  useEffect(() => {
    const handleRouteChangeStart = () => {
      loadingBarRef.current && loadingBarRef.current.continuousStart();
    };
    const handleRouteChangeComplete = () => {
      loadingBarRef.current && loadingBarRef.current.complete();
    };

    router.events.on("routeChangeStart", handleRouteChangeStart);
    router.events.on("routeChangeComplete", handleRouteChangeComplete);
    router.events.on("routeChangeError", handleRouteChangeComplete);

    return () => {
      router.events.off("routeChangeStart", handleRouteChangeStart);
      router.events.off("routeChangeComplete", handleRouteChangeComplete);
      router.events.off("routeChangeError", handleRouteChangeComplete);
    };
  }, [router]);

  // Get token from localStorage on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const localToken = localStorage.getItem("token");
      setToken(localToken);
    }
  }, []);

  useEffect(() => {
    const fetchVentures = async () => {
      if (!token) return;
      setLoading(true);
      setError(null); // Reset error before request

      // Start the loading bar when starting to fetch
      loadingBarRef.current && loadingBarRef.current.continuousStart();

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get-user-ideas`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        if (!res.ok) throw new Error("Failed to fetch ventures");
        const data = await res.json();
        setVentures(data);

        // If ventureSlug exists, select that venture and fetch its report
        if (ventureSlug) {
          let venture = data.find((v) => v.slug === ventureSlug);

          if (!venture) {
            // Try to find in example ideas
            venture = exampleIdeas.find((v) => v.slug === ventureSlug);
            console.log(venture);
            if (venture) {
              setSelectedVenture(venture);
              setFinalReport(venture.report_content);
              setLoading(false);
              return;
            }
          }
          setSelectedVenture(venture);
          // console.log(venture) // It is returning the data for the userideas schema and it doesn't have the information of paid or free
          if (venture?.report_content) {
            setFinalReport(venture.report_content);
            if (venture.report_id) {
              setReportId(venture.report_id);
            }
          } else {
            const reportRes = await fetch(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/get-report/${ventureSlug}`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "application/json",
                },
              }
            );
            const reportData = await reportRes.json(); // here in the case of paid content it can be destructured as reportData.data.report_content
            console.log(reportData.data.access_level)
            console.log("report data ", reportData)
            const ACCESS_LEVEL = reportData.data.access_level
            setAccessLevel(ACCESS_LEVEL);

            // Fallback handler
            const hasReportJson = reportData.data.report_json_content && reportData.data.report_json_content.report;

            if (!ACCESS_LEVEL) {
              console.log("access level not found or missing: ", ACCESS_LEVEL);
              if (hasReportJson) {
                setFinalReport(reportData.data.report_json_content.report);
                setRenderJsonTemplate(true)
              } else {
                console.log("report_json_content.report missing, falling back to report_content");
                setFinalReport(reportData.data.report_content);
                setRenderJsonTemplate(false)
              }

            } else if (ACCESS_LEVEL === "free") {
              if (hasReportJson) {
                console.log("Using report_json_content for free access");
                setFinalReport(reportData.data.report_json_content.report);
                setRenderJsonTemplate(true)
              } else {
                console.log("report_json_content.report missing, falling back to free_report_content.free_report_content");
                setFinalReport(reportData.data.free_report_content?.free_report_content);
                setRenderJsonTemplate(false)
              }

            } else if (ACCESS_LEVEL === "paid") {
              if (hasReportJson) {
                console.log("Using report_json_content for paid access");
                setFinalReport(reportData.data.report_json_content.report);
                setRenderJsonTemplate(true)
              } else {
                console.log("report_json_content.report missing, falling back to report_content");
                setFinalReport(reportData.data.report_content);
                setRenderJsonTemplate(false)
              }

            } else {
              console.log("unknown error here, check in section file");
            }
            
            // while in case of free report content it can be de structured as reportData.data.free_report_content.free_report_content it is doubly nested inside it.
            // console.log("The report data for paid content is here as : ", reportData.data.free_report_content.free_report_content)
            // setFinalReport(reportData.data.report_content);
            // setFinalReport(reportData.data.free_report_content.free_report_content);
            // Assuming your backend returns the report ID as _id:
            setReportId(reportData.data._id); 

            // now for the access level either I have to make another call or flow the data for access level from here itself.
          }
        }
      } catch (err) {
        console.error("Error fetching ventures:", err.message);
        setError("Failed to load ventures. Please try again later.");
      } finally {
        setLoading(false);
        loadingBarRef.current && loadingBarRef.current.complete();
      }
    };

    fetchVentures();
  }, [token, ventureSlug]);

  const handleVentureSelect = (venture) => {
    setSelectedVenture(venture);
    console.log(venture);
    setFinalReport(null);
    setReportId(null);

    router.replace(`/ideas/${venture.slug}/Executive-Overview`, undefined, {
      shallow: true,
    });
  };

  const handleClearSelectedVenture = () => {
    setSelectedVenture(null);
    setFinalReport(null);
    setReportId(null);
    router.push("/ideas");
  };

  const handleCreateNewVenture = () => {
    router.push("/ideas/new");
  };

  const handleVentureCreated = (newVenture) => {
    setVentures((prev) => [...prev, newVenture]);
    setSelectedVenture(newVenture);
  };

  const handleFinalReportGenerated = (report) => {
    setFinalReport(report);
    console.log("Generated Report:", report);
    console.log("Selected venture:", selectedVenture);
    // Automatically navigate using the selected venture's slug.
    if (selectedVenture && selectedVenture.slug) {
      router.push(`/ideas/${selectedVenture.slug}/Executive-Overview`);
    } else if (report && report.slug) {
      router.push(`/ideas/${report.slug}/Executive-Overview`);
    } else {
      console.error("No venture slug available for routing.");
    }
  };

  // Render content based on path and section
  let content;

  if (router.pathname === "/ideas") {
    if (loading) {
      content = <div className="text-center p-4">Loading Ventures...</div>;
    } else if (error || ventures.length === 0) {
      // If error or no ventures, show YourVentures (with "Create New Venture" button)
      content = (
        <YourVentures
          ventures={ventures}
          onSelectVenture={handleVentureSelect}
          onCreateNewVenture={handleCreateNewVenture}
        />
      );
    } else {
      content = (
        <YourVentures
          ventures={ventures}
          onSelectVenture={handleVentureSelect}
          onCreateNewVenture={handleCreateNewVenture}
        />
      );
    }
  } else if (router.pathname === "/ideas/new") {
    content = (
      <NewIdeaForm
        onVentureCreated={handleVentureCreated}
        onFinalReportGenerated={handleFinalReportGenerated}
      />
    );
  } else if (router.pathname === "/ideas/examples") {
    // content = <ExampleVentures onSelectVenture={handleVentureSelect} />;
  } else if (router.pathname === "/ideas/help") {
    content = <HelpPage />;
  } else if (ventureSlug && section) {
    if (!selectedVenture) {
      content = <div>Loading venture details...</div>;
    } else {
      const SectionComponent = SECTION_COMPONENTS[section];
      if (!SectionComponent) {
        content = <div>⚠️ Section "<b>{section}</b>" not found.</div>;
      } else if (!finalReport && section !== "chat") {
        content = (
          <div className="text-center text-white p-4">
            <p>Yo ! What's Up ?</p>
          </div>
        );
      } else {
        content =
          section === "chat" ? (
            <SectionComponent
              selectedVenture={selectedVenture}
              ideaId={selectedVenture._id}
              reportId={reportId}
              accessLevel={accessLevel}
            />
          ) : (
            <SectionComponent 
            finalReport={finalReport}
            accessLevel={accessLevel}
            renderJsonTemplate={renderJsonTemplate}
             />
          );
      }
    }
  } else {
    content = (
      <div className="text-center p-4">
        <p>👋 Welcome! Please select a venture to view details.</p>
      </div>
    );
  }

  return (
    <IdeasLayout
      selectedVenture={selectedVenture}
      ventures={ventures}
      finalReportGenerated={Boolean(finalReport)}
      onClearSelectedVenture={handleClearSelectedVenture}
      onCreateNewVenture={handleCreateNewVenture}
    >
      <LoadingBar
        color="linear-gradient(to right, #8e2de2, #4a00e0)"
        ref={loadingBarRef}
        height={4}
      />
      {content}
    </IdeasLayout>
  );
}
