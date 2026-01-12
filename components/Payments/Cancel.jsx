"use client"; // Required for client components

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const CancelPage = () => {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [sessionData, setSessionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessionData = async () => {
      try {
        if (!sessionId) {
          setError("Session ID not found in URL");
          setLoading(false);
          return;
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get-session-details`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ sessionId }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch session data");
        }

        const data = await response.json();
        setSessionData(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchSessionData();
  }, [sessionId]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
        {loading && <p className="text-gray-700">Loading session details...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {sessionData && (
          <>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Payment Canceled</h2>
            <p className="text-gray-700 mb-2">Your payment was not completed.</p>
            <p className="text-gray-500 text-sm mb-4">
              We encountered an issue processing your payment. Please try again or contact support if you need assistance.
            </p>

            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <p className="text-gray-700">
                <span className="font-semibold">Payment Status:</span> {sessionData.payment_status}
              </p>
            </div>

            <button
              className="mt-6 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              onClick={() => window.location.href = "/"}
            >
              Go to Homepage
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CancelPage;
