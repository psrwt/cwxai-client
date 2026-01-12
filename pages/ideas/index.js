import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { marked } from "marked";
import { motion, AnimatePresence } from "framer-motion";
import LoadingBar from "react-top-loading-bar"; // Import the loading bar
import IdeasLayout from "@/components/IdeasLayout";
import YourVentures from "@/components/YourVentures";
import ExampleVentures from "@/components/ExampleVentures";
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
          const venture = data.find((v) => v.slug === ventureSlug);
          setSelectedVenture(venture);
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
            const reportData = await reportRes.json();
            setFinalReport(reportData.data.report_content);
            // Assuming your backend returns the report ID as _id:
            setReportId(reportData.data._id);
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
            />
          ) : (
            <SectionComponent finalReport={finalReport} />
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
