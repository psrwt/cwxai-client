import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { preprocessReportContent } from "@/utils/reportUtils"; // Your markdown parser - adjust path
import { useTheme } from "@/context/ThemeContext"; // adjust path

// PDF Libraries
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import htmlToPdfmake from "html-to-pdfmake";
// Configure pdfMake fonts.
pdfMake.vfs = pdfFonts.vfs;

// DOCX & File Saver (for DOCX download)
import { saveAs } from "file-saver";

// Lucide icons
import { Download } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const toTitleCase = (str) => {
  if (!str) return "";
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

const getProblemPreview = (problem) => {
  if (!problem) return "";
  const words = problem.split(" ");
  return words.length <= 10 ? problem : words.slice(0, 10).join(" ") + "...";
};

// DownloadDropdown component styled as a sleek button with a dropdown.
const DownloadDropdown = ({ onDownloadPDF, onDownloadDOCX }) => {
  const [show, setShow] = useState(false);
  const toggle = () => setShow((prev) => !prev);
  return (
    <div className="relative inline-block text-left">
      <motion.div
        role="button"
        onClick={toggle}
        className={` border-[0.5px] border-gray-800 group relative inline-flex items-center justify-center rounded-xl bg-gray-900 px-8 md:px-4 md:py-3 py-6 font-semibold text-white transition-all duration-200 hover:bg-gray-800 hover:shadow-md cursor-pointer w-max mx-4`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* On medium screens and up, show text; on mobile, show only the download icon */}
        <span className="hidden md:inline">Download ▼</span>
        <span className="md:hidden absolute ">
          <Download size={20} />
        </span>
      </motion.div>
      {show && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10"
          onMouseLeave={() => setShow(false)}
        >
          <div className="py-1">
            <button
              onClick={() => {
                setShow(false);
                onDownloadPDF();
              }}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              PDF
            </button>
            <button
              onClick={() => {
                setShow(false);
                onDownloadDOCX();
              }}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              DOCX
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const YourVentures = ({ ventures, onSelectVenture, onCreateNewVenture }) => {
  const { theme } = useTheme();
  const [backendURL, setBackendURL] = useState(""); // Define state for backend URL

  useEffect(() => {
    // Check if running on the client-side before accessing window
    if (typeof window !== 'undefined') {
      setBackendURL(process.env.NEXT_PUBLIC_BACKEND_URL || ""); // Default to empty string if not defined
    }
  }, []);


  const sortedVentures =
    ventures.length > 0 && ventures[0].created_at
      ? ventures.slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      : ventures.slice().reverse();

  // Function to download PDF using pdfmake.
  const handleDownloadPdf = async (venture) => {
    const token = localStorage.getItem("token");

    if (!backendURL) {
      console.error("Backend URL is not defined.");
      return;
    }

    try {
      const response = await fetch(
        `${backendURL}/chat/get-report/${venture.slug}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch report");
      const data = await response.json();
      const reportContent = data.data.report_content; // assumed to be an object with sections

      // Define your custom order for sections.
      const sectionOrder = [
        "executive_summary",
        "problem_validation",
        "market_analysis",
        "industry_insights",
        "market_size_estimation",
        "swot_analysis",
        "vrio_analysis",
        "pestel_analysis",
        "porters_five_forces",
        "catwoe_analysis",
        "competitive_analysis",
        "venture_insights",
        "usp",
        "strategy",
        "marketing_strategy",
        "social_media_strategy",
        "go_to_market_strategy",
        "mvp",
        "customer_persona",
        "finances",
        "marketing_channels",
        "slogan",
      ];

      let sections = Object.keys(reportContent);
      sections.sort((a, b) => {
        const aIndex = sectionOrder.indexOf(a.toLowerCase());
        const bIndex = sectionOrder.indexOf(b.toLowerCase());
        if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      });

      const contentArray = [];
      sections.forEach((section, index) => {
        const headerHtml = `<h2>${section.replace(/_/g, " ").toUpperCase()}</h2>`;
        const processed = preprocessReportContent(reportContent[section]);
        const sectionHtml = headerHtml + processed.content;
        const htmlContent = `<div class="prose">${sectionHtml}</div>`;
        const pdfContent = htmlToPdfmake(htmlContent, {
          defaultStyles: {
            prose: { fontSize: 12, lineHeight: 1.1, margin: [0, 0, 0, 0] },
            h2: { fontSize: 14, bold: true, margin: [0, 4, 0, 4] },
            h3: { fontSize: 14, bold: true, margin: [0, 4, 0, 4] }, // if applicable
            h4: { fontSize: 12, bold: true, margin: [0, 4, 0, 4] },
            p: { margin: [0, 0, 0, 0] },
            ul: { margin: [0, 0, 0, 0], listType: "disc", marginLeft: 15 },
            li: { margin: [0, 0, 0, 0] },
            blockquote: { margin: [2, 2, 2, 2], italics: true, color: "#555" },
          },
        });
        contentArray.push(...pdfContent);
        if (index < sections.length - 1) {
          contentArray.push({ text: "", pageBreak: "after" });
        }
      });

      const docDefinition = {
        pageSize: "A4",
        pageMargins: [40, 40, 40, 40],
        content: contentArray,
        defaultStyle: { fontSize: 12, lineHeight: 1 },
        footer: (currentPage, pageCount) => ({
          text: "cwxai.in",
          link: "http://cwxai.in",
          alignment: "right",
          margin: [0, 0, 20, 20],
          fontSize: 10,
          color: "gray",
        }),
      };

      pdfMake.createPdf(docDefinition).download(`${venture.slug}-report.pdf`);
    } catch (err) {
      console.error(err);
    }
  };

  // Function to download DOCX using html-docx-js and file-saver.
  const handleDownloadDocx = async (venture) => {
    const token = localStorage.getItem("token");
    if (!backendURL) {
      console.error("Backend URL is not defined.");
      return;
    }

    try {
      const response = await fetch(
        `${backendURL}/chat/get-report/${venture.slug}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch report");
      const data = await response.json();
      const reportContent = data.data.report_content; // assumed to be an object with sections

      const sectionOrder = [
        "executive_summary",
        "problem_validation",
        "market_analysis",
        "industry_insights",
        "market_size_estimation",
        "swot_analysis",
        "vrio_analysis",
        "pestel_analysis",
        "porters_five_forces",
        "catwoe_analysis",
        "competitive_analysis",
        "venture_insights",
        "usp",
        "strategy",
        "marketing_strategy",
        "social_media_strategy",
        "go_to_market_strategy",
        "mvp",
        "customer_persona",
        "finances",
        "marketing_channels",
        "slogan",
      ];

      let sections = Object.keys(reportContent);
      sections.sort((a, b) => {
        const aIndex = sectionOrder.indexOf(a.toLowerCase());
        const bIndex = sectionOrder.indexOf(b.toLowerCase());
        if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      });

      let htmlDoc = `<html><head><meta charset="utf-8"><style>
        body { font-family: Helvetica, Arial, sans-serif; font-size: 12px; line-height: 1.4; margin: 0; padding: 0; }
        h2 { font-size: 14px; font-weight: bold; margin: 10px 0; }
        p { margin: 0 0 10px 0; }
        ul { list-style: disc; margin: 0 0 10px 20px; padding-left: 0; }
        li { margin: 0 0 5px 0; }
        blockquote { margin: 10px 20px; padding-left: 10px; border-left: 3px solid #ccc; }
        .section { margin-bottom: 20px; }
      </style></head><body>`;

      sections.forEach((section, index) => {
        const headerHtml = `<h2>${section.replace(/_/g, " ").toUpperCase()}</h2>`;
        const processed = preprocessReportContent(reportContent[section]);
        htmlDoc += `<div class="section">${headerHtml}${processed.content}</div>`;
        if (index < sections.length - 1) {
          htmlDoc += `<p style="page-break-after: always;"> </p>`;
        }
      });
      htmlDoc += `</body></html>`;

      // Check if htmlDocx is available and `window` is defined
      if (typeof window !== 'undefined' && (!window.htmlDocx || typeof window.htmlDocx.asBlob !== "function")) {
        console.error(
          "htmlDocx library is not loaded. Please ensure you have included the required script in your _document.js or similar."
        );
        return;
      }

      const converted = window.htmlDocx.asBlob(htmlDoc);
      saveAs(converted, `${venture.slug}-report.docx`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <h2
          className={` ${theme === "light" ? "text-gray-900" : "text-gray-200"
            } text-2xl font-bold`}
        >
          Your Ideas
        </h2>
        <button
          className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition duration-300 shadow-md"
          onClick={onCreateNewVenture}
        >
          + Evaluate New Idea
        </button>
      </div>
      {ventures.length === 0 ? (
        <p className="text-gray-500 text-center mt-4">
          No ideas yet. Create one to get started!
        </p>
      ) : (
        <motion.ul
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {sortedVentures.map((venture) => (
              <motion.li
                key={venture.slug}
                variants={itemVariants}
                exit={{
                  opacity: 0,
                  x: 20,
                  transition: { duration: 0.3 },
                }}
              >
                <div
                  className={`border ${theme === "light"
                      ? "bg-white border-gray-300 hover:border-purple-500"
                      : "bg-[#0c1525] border-gray-500 hover:border-purple-600"
                    } flex justify-between items-center rounded-xl shadow-lg hover:shadow-xl  transition-border duration-300`}
                >
                  <button
                    className="w-full text-left p-6 font-semibold"
                    onClick={() => onSelectVenture(venture)}
                  >
                    <div>
                      <span
                        className={`${theme === "light"
                            ? "text-purple-600"
                            : "text-gray-300"
                          } md:text-lg `}
                      >
                        {venture.title}
                      </span>
                      {venture.problem && (
                        <span
                          className={` text-sm md:text-base ${theme === "light" ? "text-gray-700" : "text-gray-500"
                            }`}
                        >
                          {" "}
                          - {getProblemPreview(venture.problem)}
                        </span>
                      )}
                    </div>
                  </button>
                  <DownloadDropdown
                    onDownloadPDF={() => handleDownloadPdf(venture)}
                    onDownloadDOCX={() => handleDownloadDocx(venture)}
                  />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
};

export default YourVentures;