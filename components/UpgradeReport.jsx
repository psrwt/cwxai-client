"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export default function UpgradeModal({ isOpen, onClose }) {
  const router = useRouter();
  const { asPath } = router;
  const slugMatch = asPath.match(/\/ideas\/([^/]+)/);
  const slug = slugMatch ? slugMatch[1] : null;

  const [paidCredits, setPaidCredits] = useState(null);
  const [loading, setLoading] = useState(false);
  const [taskId, setTaskId] = useState(null);
  const [progress, setProgress] = useState({ current: 0, total: 0, status: "" });
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  // Fetch user credits
  useEffect(() => {
    if (!isOpen) return;

    const fetchCredits = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/info/user`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        setPaidCredits(json.user?.credits?.paid_credits ?? 0);
      } catch (err) {
        console.error("Error fetching credits:", err);
        setPaidCredits(0);
      }
    };

    fetchCredits();
    return () => clearTimeout(timerRef.current);
  }, [isOpen]);

  const pollStatus = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/run/workflow-task-status/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const json = await res.json();

      if (json.state === "SUCCESS") {
        clearTimeout(timerRef.current);
        setProgress({ current: 1, total: 1, status: "Completed" });
        setLoading(false);
        onClose();
        router.replace(asPath); // Refresh page
        window.location.reload();
      } else if (json.state === "FAILURE") {
        clearTimeout(timerRef.current);
        setError(json.error || "Something went wrong.");
        setLoading(false);
      } else {
        const meta = json.progress || {};
        setProgress({
          current: meta.current || 0,
          total: meta.total || 1,
          status: meta.status || "Processing...",
        });
        timerRef.current = setTimeout(() => pollStatus(id), 2000);
      }
    } catch (err) {
      console.error("Polling failed:", err);
      clearTimeout(timerRef.current);
      setError("Network error while polling status.");
      setLoading(false);
    }
  };

  const startWorkflow = async () => {
    setLoading(true);
    setError(null);

    if ((paidCredits ?? 0) === 0) {
      router.push(`/plans?returnUrl=${encodeURIComponent(asPath)}`);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/run/upgrade-report-and-execute-workflow`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ slug }),
        }
      );

      const data = await res.json();
      const { task_id } = data;
      if (!task_id) throw new Error("No task ID received.");

      setTaskId(task_id);
      await pollStatus(task_id);
    } catch (err) {
      console.error("Workflow start failed:", err);
      setError("Failed to start workflow.");
      setLoading(false);
    }
  };

  const percent =
    progress.total > 0
      ? Math.round((progress.current / progress.total) * 100)
      : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={fadeVariants}
        >
          {/* backdrop */}
          <motion.div
            className={`absolute inset-0 backdrop-blur-xs`}
            onClick={!loading ? onClose : undefined}
            variants={fadeVariants}
          />

          {/* modal */}
          <motion.div
            className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full z-10 relative"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            {/* header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-black">
                Upgrade to Full Report
              </h3>
              <button
                onClick={!loading ? onClose : undefined}
                disabled={loading}
                className="disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            {/* progress bar */}
            {taskId && (
              <motion.div className="mb-4" initial="hidden" animate="visible">
                <p className="text-center text-gray-700 mb-2">
                  {progress.status || "Starting..."}
                </p>
                <div className="relative w-full bg-gray-300 rounded-full h-6 overflow-hidden mb-1">
                  <motion.div
                    className="h-6 rounded-full bg-purple-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                  {/* glowing animated overlay */}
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
                </div>
                <p className="text-right text-sm text-gray-600">Go take a 3.5 min walk. {percent}%</p>
              </motion.div>
            )}

            {/* error message */}
            {error && (
              <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
            )}

            {/* loading spinner */}
            {loading && !taskId && (
              <div className="flex justify-center items-center py-6">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-600" />
              </div>
            )}

            {/* initial CTA */}
            {!taskId && !loading && (
              <>
                {paidCredits === null ? (
                  <p className="text-gray-600 text-sm">Loading credits…</p>
                ) : (
                  <>
                    <p className="text-gray-800 mb-4 text-sm">
                      {paidCredits > 0
                        ? `You have ${paidCredits} credit${paidCredits > 1 ? "s" : ""}.`
                        : "You have no credits."}
                    </p>
                    <ul className="list-disc pl-5 text-gray-700 text-sm mb-6">
                      <li>Full source transparency</li>
                      <li>Data-backed insights</li>
                      <li>Deeper strategic analysis</li>
                      <li>Priority AI chat support</li>
                    </ul>
                    <button
                      onClick={startWorkflow}
                      disabled={loading}
                      className="w-full py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-500 transition disabled:opacity-50"
                    >
                      {paidCredits > 0
                        ? "Generate Advanced Report"
                        : "Purchase Credits"}
                    </button>
                  </>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
