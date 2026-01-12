import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const SuccessPage = () => {
    const router = useRouter();
    const { session_id } = router.query;
    const [sessionData, setSessionData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSessionData = async () => {
            if (!session_id) return;

            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get-session-details`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ sessionId: session_id }),
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Failed to fetch session data');
                }

                const data = await response.json();
                setSessionData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSessionData();
    }, [session_id]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
            <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
                {loading && <p className="text-gray-700">Loading session details...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {sessionData && (
                    <>
                        <h2 className="text-2xl font-bold text-green-600 mb-4">Payment Successful!</h2>
                        <p className="text-gray-700 mb-2">Thank you for your purchase.</p>
                        <p className="text-gray-500 text-sm mb-4">
                            Your payment has been successfully processed.
                        </p>

                        <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
                            <p className="text-gray-700">
                                <span className="font-semibold">Payment Status:</span> {sessionData.payment_status}
                            </p>
                            <p className="text-gray-700">
                                <span className="font-semibold">Amount Paid:</span> ${(sessionData.amount_total / 100).toFixed(2)}
                            </p>
                        </div>

                        <button
                            className="mt-6 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                            onClick={() => router.push('/')}
                        >
                            Go to Homepage
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default SuccessPage;
