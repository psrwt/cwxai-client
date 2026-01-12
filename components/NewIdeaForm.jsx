"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { marked } from "marked";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

// A simple purple spinner using Tailwind classes.
const Spinner = () => (
  <div className="flex items-center justify-center">
    <div className="w-6 h-6 border-4 border-purple-500 border-dashed rounded-full animate-spin"></div>
  </div>
);

// Variants for smooth transitions
const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
};

const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
};

const NewIdeaForm = ({ onVentureCreated, onFinalReportGenerated }) => {
  const { theme } = useTheme();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [idea, setIdea] = useState("");
  const [location, setLocation] = useState("");
  const [generatedIdea, setGeneratedIdea] = useState(null);
  const [additionalInput, setAdditionalInput] = useState("");
  const [isEditingResponse, setIsEditingResponse] = useState(false);
  const [editableResponse, setEditableResponse] = useState("");

  // Loading states for different requests.
  const [isGeneratingIdea, setIsGeneratingIdea] = useState(false);
  const [isReEvaluating, setIsReEvaluating] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // States for report task progress 
  const [reportTaskId, setReportTaskId] = useState(null);
  const [reportId, setReportId] = useState(null);
  const [taskProgress, setTaskProgress] = useState({ current: 0, total: 0, status: "" });
  const [reportError, setReportError] = useState(null);

  // New state for the confirmation modal
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState("paid"); // "paid" or "free"

  // State for showing modal and handling navigation
  const [showCreditsModal, setShowCreditsModal] = useState(false);

  // Retrieve token safely from localStorage
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Handle modal action for buying credits.
  const handleBuyCredits = () => {
    router.push("/plans"); // Navigate to the plans page to buy credits
    setShowCreditsModal(false); // Close the modal
  };

  useEffect(() => {
    if (showCreditsModal) {
      const timer = setTimeout(() => {
        handleBuyCredits(); // This navigates to "/plans"
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showCreditsModal]);

  // Handle initial idea generation.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsGeneratingIdea(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get-problem-statement`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idea, title, location }),
        }
      );
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to generate content idea: ${errorText}`);
      }
      const data = await res.json();
      console.log("Generated idea:", data);
      setGeneratedIdea(data);
      // Assume problem_response is an object with a "content" property.
      setEditableResponse(data.problem_response?.content || "");
      onVentureCreated(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingIdea(false);
    }
  };

  // Handler for re-evaluating the idea.
  const handleReEvaluate = async () => {
    setIsReEvaluating(true);
    try {
      if (!generatedIdea) throw new Error("No generated idea available");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/re-evaluate`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            idea,
            title,
            additionalInput,
            currentResponse: editableResponse,
            userideasId: generatedIdea._id,
            location,
          }),
        }
      );
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to re-evaluate idea: ${errorText}`);
      }
      const data = await res.json();
      console.log("Re-evaluated data:", data);
      setGeneratedIdea((prev) => ({
        ...prev,
        problem_response: data.problem_response,
      }));
      setEditableResponse(data.problem_response || "No content received");
    } catch (error) {
      console.error(error);
    } finally {
      setIsReEvaluating(false);
    }
  };

  // Poll the task status.
  const startPollingTaskStatus = (taskId) => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/run/workflow-task-status/${taskId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Failed to fetch task status: ${errorText}`);
        }
        const statusData = await res.json();
        setTaskProgress(statusData.progress || {});

        if (statusData.state === "SUCCESS") {
          clearInterval(interval);
          if (onFinalReportGenerated && statusData.result) {
            console.log("Report result:", statusData.result);
            setReportId(statusData.result.report.reportId);
            onFinalReportGenerated(statusData.result.report);
          }
          setReportTaskId(null);
        } else if (statusData.state === "FAILURE") {
          clearInterval(interval);
          setReportError(statusData.error || "Task failed.");
          setReportTaskId(null);
        }
      } catch (err) {
        console.error(err);
        clearInterval(interval);
        setReportError(err.message);
        setReportTaskId(null);
      }
    }, 3000);
  };

  // Handler for generating a report.
  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    setReportError(null);
    try {
      if (!generatedIdea) throw new Error("No generated idea available.");
      const resWorkflow = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/run/execute-workflow-and-generate-report`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            problem_response: editableResponse,
            userideasId: generatedIdea._id,
            slug: generatedIdea.slug,
            location,
            access_level : reportType,
          }),
        }
      );
      if (!resWorkflow.ok) {
        const errorText = await resWorkflow.text();
        throw new Error(`Failed to generate workflow report: ${errorText}`);
      }
      const data = await resWorkflow.json();
      console.log("Report generation response:", data);
      if (data.task_id) {
        setReportTaskId(data.task_id);
        startPollingTaskStatus(data.task_id);
      } else {
        throw new Error("No task_id returned from report generation endpoint.");
      }
    } catch (error) {
      console.error(error);
      if (error.message.includes("Insufficient credits")) {
        setShowCreditsModal(true);
      } else {
        setReportError(error.message);
      }
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <motion.div
      className="p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Progress Bar & Glowing Status */}
      {reportTaskId && (
        <motion.div
          className="mb-4"
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.div
            className="w-full bg-gray-200 rounded-full h-4 overflow-hidden relative"
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              className="h-4 rounded-full"
              style={{
                background: "linear-gradient(90deg, #7c3aed, #a855f7)",
                width:
                  taskProgress.total > 0
                    ? `${(taskProgress.current / taskProgress.total) * 100}%`
                    : "0%",
              }}
              animate={{
                width:
                  taskProgress.total > 0
                    ? `${(taskProgress.current / taskProgress.total) * 100}%`
                    : "0%",
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-0 left-0 h-full w-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)",
                pointerEvents: "none",
              }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          <motion.p
            className="text-sm text-gray-600 mt-1 text-center"
            animate={{
              textShadow: [
                "0px 0px 0px rgba(255,255,255,0)",
                "0px 0px 8px rgba(255,255,255,0.8)",
                "0px 0px 0px rgba(255,255,255,0)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            {taskProgress.status}
          </motion.p>
        </motion.div>
      )}

      <AnimatePresence exitBeforeEnter>
        {!generatedIdea ? (
          <motion.div key="form" variants={containerVariants}>
            <h2 className={`text-2xl font-bold mb-4 ${theme === "light" ? "text-gray-800" : "text-gray-100"}`}>
              Evaluate Your Idea Now !!
            </h2>
            <form onSubmit={handleSubmit} className={`max-w-md ${theme === "light" ? "text-gray-700" : "text-gray-400"}`}>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title of your idea"
                className="w-full p-2 border border-gray-300 rounded-lg mb-4"
                required
              />
              <input
                type="text"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Describe your idea here"
                className="w-full p-2 border border-gray-300 rounded-lg mb-4"
                required
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your business specific location (optional)"
                className="w-full p-2 border border-gray-300 rounded-lg mb-4"
              />
              <button
                type="submit"
                disabled={isGeneratingIdea}
                className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition duration-300 disabled:opacity-50 w-full sm:w-auto"
              >
                {isGeneratingIdea ? <Spinner /> : " Start Thinking "}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div key="generated" variants={containerVariants} className={`${theme === "light" ? "text-gray-800" : "text-gray-300"}`}>
            <h2 className="text-2xl font-bold mb-4">Generated Detailed Response</h2>
            <div className="mb-4">
              <strong>Problem:</strong>
              <p>{generatedIdea.problem}</p>
            </div>
            <div className="mb-4 relative">
              <strong>Problem Response:</strong>
              <div className="relative border border-gray-300 p-2 rounded-lg">
                {isEditingResponse ? (
                  <>
                    <motion.textarea
                      className="w-full p-2 border border-gray-300 rounded-lg"
                      style={{ height: "20vh" }}
                      value={editableResponse}
                      onChange={(e) => setEditableResponse(e.target.value)}
                      variants={fadeVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    />
                    <motion.div
                      className="mt-4"
                      variants={fadeVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <h4 className="font-bold">Preview:</h4>
                      <div
                        className="markdown-content text-base prose"
                        dangerouslySetInnerHTML={{ __html: marked(editableResponse) }}
                      />
                    </motion.div>
                    <motion.button
                      onClick={() => setIsEditingResponse(false)}
                      className="absolute top-2 right-2 text-purple-500 hover:text-purple-700 border border-purple-500 rounded-full p-1 bg-purple-100"
                      aria-label="Save"
                      variants={fadeVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.button>
                  </>
                ) : (
                  <>
                    <motion.div
                      className="markdown-content text-base prose"
                      dangerouslySetInnerHTML={{ __html: marked(editableResponse) }}
                      variants={fadeVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    />
                    <motion.button
                      onClick={() => setIsEditingResponse(true)}
                      className="absolute top-2 right-2 text-purple-500 hover:text-purple-700 border border-purple-500 rounded-full p-1 bg-purple-100"
                      aria-label="Edit"
                      variants={fadeVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487a2.593 2.593 0 00-3.66 0l-8.83 8.83a2.593 2.593 0 00-.76 1.347l-.9 3.602a.75.75 0 00.93.93l3.602-.9a2.593 2.593 0 001.347-.76l8.83-8.83a2.593 2.593 0 000-3.66z" />
                      </svg>
                    </motion.button>
                  </>
                )}
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-semibold mb-2">
                Additional Modifications (optional):
              </label>
              <motion.textarea
                className="w-full p-2 border border-gray-300 rounded-lg"
                value={additionalInput}
                onChange={(e) => setAdditionalInput(e.target.value)}
                placeholder="Enter additional thoughts..."
                variants={fadeVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              />
            </div>

            {!isGeneratingReport && !reportTaskId && (
              <motion.div
                className="flex flex-col sm:flex-row gap-4 items-center"
                variants={fadeVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <button
                  onClick={handleReEvaluate}
                  disabled={isReEvaluating || isGeneratingReport || showReportModal}
                  className="px-5 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-300 disabled:opacity-50 w-full sm:w-auto"
                >
                  {isReEvaluating ? <Spinner /> : "Re-evaluate Idea"}
                </button>
                <button
                  onClick={() => setShowReportModal(true)}
                  disabled={isGeneratingReport || showReportModal || showCreditsModal}
                  className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300 disabled:opacity-50 w-full sm:w-auto relative"
                >
                  {isGeneratingReport ? <Spinner /> : "Generate Report"}
                  {showCreditsModal && (
                    <motion.div
                      className="absolute top-[-60px] left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-sm rounded-md p-2 shadow-lg md:w-max"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      You have insufficient credits to generate the report. Redirecting to plans page....
                    </motion.div>
                  )}
                </button>
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-sm text-gray-500"
                >
                  (It may take approx 5 minutes to generate the report)
                </motion.span>
              </motion.div>
            )}

            {reportError && (
              <motion.div
                className="mt-4 text-red-600"
                variants={fadeVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                Error: {reportError}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal for Report Generation */}
      <AnimatePresence>
      {showReportModal && (
  <motion.div
    className="fixed inset-0 bg-white/1 backdrop-blur flex items-center justify-center z-50" // Opaque gray background
    variants={fadeVariants}
    initial="hidden"
    animate="visible"
    exit="hidden"
  >
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6 w-11/12 max-w-md"
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h3 className="text-xl font-bold mb-4">Choose Report Type</h3>

      <div className="mb-4 flex gap-4">
        <button
          className={`px-4 py-2 rounded-md transition-all ${
            reportType === "free" ? "bg-purple-600 text-white" : "bg-gray-300 text-gray-700"
          }`} // Reduced border radius
          onClick={() => setReportType("free")}
        >
          Standard Report (Free)
        </button>

        <button
          className={`px-4 py-2 rounded-md transition-all ${
            reportType === "paid" ? "bg-purple-600 text-white" : "bg-gray-300 text-gray-700"
          }`} // Reduced border radius
          onClick={() => setReportType("paid")}
        >
          Advanced Report (Paid)
        </button>
      </div>

      <p className="mb-4">
        Generating this report will consume <strong>1 {reportType === "free" ? "free" : "paid"} credit</strong>.
      </p>

      <div className="flex justify-end gap-4">
        <button
          className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition disabled:opacity-50" // Reduced border radius
          onClick={() => setShowReportModal(false)}
        >
          Cancel
        </button>
        <button
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition disabled:opacity-50" // Reduced border radius
          onClick={() => {
            setShowReportModal(false);
            handleGenerateReport(reportType);  // pass the selected type
          }}
        >
          Continue
        </button>
      </div>
    </motion.div>
  </motion.div>
)}

      </AnimatePresence>
    </motion.div>
  );
};

export default NewIdeaForm;
