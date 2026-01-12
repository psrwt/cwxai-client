"use client";

import React, { useState } from "react";
import parse from "html-react-parser";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { preprocessReportContent } from "@/utils/reportUtils";
import UpgradeModal from "./UpgradeReport";

const LockIcon = () => (
  <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c.552 0 1-.448 1-1V8a3 3 0 10-6 0v2c0 .552.448 1 1 1m6 0v10H6V11h12z" />
  </svg>
);


// Mapping of heading text to background style objects.
const sectionBackgrounds = {
  // USP (h2 headings)
  "Key Differentiators": { backgroundColor: "#f0f0f0", padding: "0.5rem", borderLeft: "4px solid #007acc" },
  "Customer Benefits": { backgroundColor: "#f7f7f7", padding: "0.5rem", borderLeft: "4px solid #ff9800" },
  "Value Proposition Statement": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #4caf50" },
  "Competitive Positioning": { backgroundColor: "#ffe0e0", padding: "0.5rem", borderLeft: "4px solid #f44336" },
  
  // Problem Validation Backgrounds
  "Unmet Customer Needs": { backgroundColor: "#fffde7", padding: "0.5rem", borderLeft: "4px solid #fbc02d" },
  "Operational Inefficiencies": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1e88e5" },
  "Stakeholder Pain Points": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #e53935" },
  "Currency Figures": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },

  // Market Analysis Backgrounds
  "Market Analysis": { backgroundColor: "#f9fbe7", padding: "0.5rem", borderLeft: "4px solid #afb42b" },
  "Target Audience": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1e88e5" },
  "Total Addressable Market (TAM)": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Competitor Analysis": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #e53935" },

  // Industry Insights Backgrounds
  "Current Trends & Opportunities": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Market Growth & Key Drivers": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Competitive Landscape & Benchmarks": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },

  // Market Size Estimation Backgrounds
  "Serviceable Available Market (SAM)": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },
  "Serviceable Obtainable Market (SOM)": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },

  // Competitive Analysis Backgrounds
  "Key Competitors": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #4caf50" },
  "Competitor Comparison": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },
  "Differentiation Strategy": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },

  // Venture Insights Backgrounds
  "Market Opportunity": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Investment Potential": { backgroundColor: "#e0f7fa", padding: "0.5rem", borderLeft: "4px solid #007acc" },
  "Key Success Factors": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },

  // Strategy Backgrounds
  "Short-Term Goals (1-3 Years)": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #2196f3" },
  "Long-Term Goals (5-10 Years)": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #4caf50" },
  "Growth Drivers & Risk Mitigation": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #f44336" },
  "Action Plan": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ff9800" },
  "Market Challenges & Opportunities": { backgroundColor: "#f1f8e9", padding: "0.5rem", borderLeft: "4px solid #8bc34a" },
  "Key Regulatory, Economic, or Competitive Factors": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },

  // Marketing Strategy Backgrounds
  "Positioning, Messaging, and USP": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Marketing Channels and Budget": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "KPIs and Success Metrics": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },

  // Social Media Strategy Backgrounds
  "Platform Selection & Content Plan": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Content Themes & Engagement Tactics": { backgroundColor: "#f1f8e9", padding: "0.5rem", borderLeft: "4px solid #8bc34a" },
  "Key Performance Indicators (KPIs)": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },
  "Paid Advertising (if applicable)": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ff9800" },
  "Best Platform:": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #2196f3" },
  "Second Platform:": { backgroundColor: "#f3e5f5", padding: "0.5rem", borderLeft: "4px solid #9c27b0" },
  "Additional Channel:": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Additional Considerations": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ff9800" },

  // Market Entry & Launch Plan Backgrounds
  "Market Entry & Launch Plan": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Launch Timeline": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Resource Allocation": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },
  "Distribution & Customer Acquisition": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },
  "Sales Channels": { backgroundColor: "#e0f2f1", padding: "0.5rem", borderLeft: "4px solid #26a69a" },
  "Marketing Strategies": { backgroundColor: "#fce4ec", padding: "0.5rem", borderLeft: "4px solid #d81b60" },
  "Local Adaptation": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Key Metrics (KPIs)": { backgroundColor: "#f3e5f5", padding: "0.5rem", borderLeft: "4px solid #9c27b0" },

  // MVP Backgrounds
  "Core Features": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Essential Feature 1: Certified Yoga Instructor Database": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Essential Feature 2: Affordable Class Packages": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },
  "Differentiator: Culturally Relevant Yoga Programs": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },
  "Target Market & Testing": { backgroundColor: "#fce4ec", padding: "0.5rem", borderLeft: "4px solid #d81b60" },
  "Business Model & Feasibility": { backgroundColor: "#e0f2f1", padding: "0.5rem", borderLeft: "4px solid #26a69a" },
  "Development Phases & Milestones": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Financial Estimates": { backgroundColor: "#f3e5f5", padding: "0.5rem", borderLeft: "4px solid #9c27b0" },
  "Potential Risks & Challenges": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },

  // Customer Persona Backgrounds
  "Persona Name:": { backgroundColor: "#f3e5f5", padding: "0.5rem", borderLeft: "4px solid #9c27b0" },
  "Demographics": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Behavioral Patterns & Pain Points": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },
  "Key Pain Points": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },
  "Buying Motivations & Decision Factors": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Preferred Marketing & Sales Channels": { backgroundColor: "#e0f2f1", padding: "0.5rem", borderLeft: "4px solid #26a69a" },

  // Finances Backgrounds
  "Revenue Model": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Revenue Streams": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Cost Structure & Profitability": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #d32f2f" },
  "Funding & Investment": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ffb300" },

  // Marketing Channels Backgrounds
  "Top Channel:": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #2196f3" },
  "High-Impact Channel:": { backgroundColor: "#f3e5f5", padding: "0.5rem", borderLeft: "4px solid #9c27b0" },
  "Additional Strong Channel:": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Additional Considerations": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ff9800" },

  // Slogan Options & Reasoning Backgrounds
  "Slogan Option 1:": { backgroundColor: "#e3f2fd", padding: "0.5rem", borderLeft: "4px solid #2196f3" },
  "Slogan Option 2:": { backgroundColor: "#e0f7fa", padding: "0.5rem", borderLeft: "4px solid #1976d2" },
  "Slogan Option 3:": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #43a047" },
  "Reasoning:": { backgroundColor: "#fff3e0", padding: "0.5rem", borderLeft: "4px solid #ff9800" },

  // Executive Summary keys (h3 headings)
  "Overview": { backgroundColor: "#f5f5f5", padding: "0.5rem", borderLeft: "4px solid #4a90e2" },
  "Key Insights": { backgroundColor: "#e0f7fa", padding: "0.5rem", borderLeft: "4px solid #007acc" },
  "Market Positioning": { backgroundColor: "#fff9c4", padding: "0.5rem", borderLeft: "4px solid #ff9800" },
  "Competitive Edge": { backgroundColor: "#ffe0b2", padding: "0.5rem", borderLeft: "4px solid #f44336" },
  "Growth Potential": { backgroundColor: "#e8f5e9", padding: "0.5rem", borderLeft: "4px solid #4caf50" },
  "Risks & Challenges": { backgroundColor: "#ffebee", padding: "0.5rem", borderLeft: "4px solid #f44336" },
  "Feasibility Score": { backgroundColor: "#f3e5f5", padding: "0.5rem", borderLeft: "4px solid #9c27b0" },
  
  // SWOT Analysis (h3)
  "Strengths": { backgroundColor: "#e6f4ea" },
  "Weaknesses": { backgroundColor: "#fdecea" },
  "Opportunities": { backgroundColor: "#e7f3fe" },
  "Threats": { backgroundColor: "#fff4e5" },
  
  // VRIO Analysis (h3)
  "Value": { backgroundColor: "#e0f7fa" },
  "Rarity": { backgroundColor: "#fff9c4" },
  "Imitability": { backgroundColor: "#ffebee" },
  "Organization": { backgroundColor: "#e8f5e9" },
  
  // PESTEL Analysis (h3)
  "Political": { backgroundColor: "#e8eaf6" },
  "Economic": { backgroundColor: "#e0f2f1" },
  "Social": { backgroundColor: "#fce4ec" },
  "Technological": { backgroundColor: "#e8f5e9" },
  "Environmental": { backgroundColor: "#fffde7" },
  "Legal": { backgroundColor: "#f3e5f5" },
  
  // Porters Five Forces (h3)
  "Threat of New Entrants": { backgroundColor: "#e1f5fe" },
  "Bargaining Power of Suppliers": { backgroundColor: "#ffecb3" },
  "Bargaining Power of Buyers": { backgroundColor: "#f0f4c3" },
  "Threat of Substitutes": { backgroundColor: "#ffe0b2" },
  "Industry Rivalry": { backgroundColor: "#d1c4e9" },
  
  // CATWOE Analysis (h3)
  "Customers": { backgroundColor: "#e8f5e9" },
  "Actors": { backgroundColor: "#fff3e0" },
  "Transformation Process": { backgroundColor: "#e3f2fd" },
  "Worldview": { backgroundColor: "#fce4ec" },
  "Owner": { backgroundColor: "#ede7f6" },
  "Environmental Constraints": { backgroundColor: "#f3e5f5" }
};

export const getBgStyleForHeading = (headingText) => {
  const defaultStyle = { backgroundColor: "#f9f9f9", padding: "0.5rem", borderLeft: "4px solid #ccc" };
  if (sectionBackgrounds[headingText]) {
    return sectionBackgrounds[headingText];
  }
  for (const key in sectionBackgrounds) {
    if (headingText.startsWith(key)) {
      return sectionBackgrounds[key];
    }
  }
  return defaultStyle;
};

const splitContentByHeading = (html) => {
  const regex = /((<h[234][^>]*>).*?(<\/h[234]>)[\s\S]*?)(?=<h[234]|$)/gi;
  return html.match(regex) || [];
};

const ReportSection = ({ title, text, layout = "single" , accessLevel, paidCredits, onDeductCredit}) => {
  const { content, sources } = preprocessReportContent(text);
  const [showSources, setShowSources] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);

  const toggleSources = () => setShowSources((v) => !v);
  const toggleUpgrade = () => setModalOpen((v) => !v);

  // when user has credits, call your advanced-report endpoint
  const handleGenerateAdvanced = async () => {
    await fetch(`/api/reports/${reportId}/generate-advanced`, { method: "POST" });
    onDeductCredit();
    setModalOpen(false);
    // ideally re-load content so `sources` now appear
  };

  

  let finalContent = content;
  if (title) {
    const headingRegex = /^<h1>(.*?)<\/h1>\s*/i;
    const match = finalContent.match(headingRegex);
    if (match && match[1].trim().toUpperCase() === title.trim().toUpperCase()) {
      finalContent = finalContent.replace(headingRegex, "");
    }
  }

  const sections = splitContentByHeading(finalContent);
  const renderedSections = sections.map((sectionHtml, index) => {
    const headingMatch = sectionHtml.match(/<h[234][^>]*>(.*?)<\/h[234]>/i);
    let headingText = "";
    let bgStyle = {};
    if (headingMatch) {
      headingText = headingMatch[1].replace(/<[^>]+>/g, "").trim();
      headingText = headingText.replace(/&amp;/g, "&");
      bgStyle = getBgStyleForHeading(headingText);
    }
    return (
      <div key={index} className="mb-4 rounded p-3" style={bgStyle}>
        <div>{parse(sectionHtml)}</div>
      </div>
    );
  });

return (
    <div className="report-section mb-6">
      {title && <h3 className="md:text-xl font-bold mb-2">{title}</h3>}
      <div className="markdown-content text-sm md:text-base prose text-black">
        {layout === "split" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderedSections}
          </div>
        ) : (
          <div>{renderedSections}</div>
        )}
      </div>

      {/* Show Sources / Unlock button */}
      <div className="mt-4">
        <motion.button
          className="inline-flex items-center justify-center px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow"
          onClick={() => {
            accessLevel === "paid" ? toggleSources() : toggleUpgrade();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Show Sources
          <svg
            aria-hidden="true"
            viewBox="0 0 10 10"
            width="10"
            height="10"
            className="ml-2 stroke-current"
          >
            <path d="M0 5h7" />
            <path d="M1 1l4 4-4 4" />
          </svg>
        </motion.button>
      </div>

      {/* Paid-user sources modal */}
      <AnimatePresence>
        {showSources && accessLevel === "paid" && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={toggleSources}
            />
            <motion.div
              className="bg-white rounded-xl p-6 shadow-2xl z-10 max-w-md w-full text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h4 className="text-xl font-semibold mb-4">Sources</h4>
              <ul className="text-left max-h-64 overflow-y-auto thin-scrollbar list-disc pl-5 space-y-2 text-sm text-gray-800">
                {sources.length > 0 ? (
                  sources.map((src, i) => (
                    <li key={i}>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-blue-600"
                      >
                        {src}
                      </a>
                    </li>
                  ))
                ) : (
                  <p>No sources available.</p>
                )}
              </ul>
              <button
                className="mt-4 text-sm text-gray-600 hover:text-gray-800"
                onClick={toggleSources}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upgrade modal for free users */}
      <UpgradeModal
        isOpen={isModalOpen}
        onClose={toggleUpgrade}
      />

      {/* Thin scrollbar styles */}
      <style>{`
        .thin-scrollbar::-webkit-scrollbar { width: 4px; }
        .thin-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .thin-scrollbar::-webkit-scrollbar-thumb { background: #888; border-radius: 10px; }
        .thin-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
};

export default ReportSection;
