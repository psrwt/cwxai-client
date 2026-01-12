import React, { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function Profile() {
  const { theme } = useTheme();
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null; // Prevent errors during SSR

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!token) return;

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/info/user`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch user details");
        }

        const data = await response.json();
        console.log("User data:", data.user);
        setUser(data.user);
        setTransactions(data.transactions || []);
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };

    fetchUserDetails();
  }, [token]);

  if (!user) {
    return <div></div>;
  }

  return (
    <div className="flex flex-col items-center w-full relative top-3 md:top-5">
      {/* Profile Section */}
      <div className="p-8 md:w-[60%]">
        <h1 className={`text-center font-semibold ${theme === "light" ? "text-gray-700" : "text-gray-200"} text-2xl mb-4`}>
          PROFILE
        </h1>
        <div className="flex justify-center items-center">
          <div className="w-34 h-34 border-4 border-purple-400 rounded-full flex justify-center items-center">
            <img src={user.picture} alt="Profile" className="w-30 h-30 rounded-full mx-auto" />
          </div>
        </div>
        <h2 className={`text-2xl sm:text-3xl ${theme === "light" ? "text-gray-800" : "text-gray-100"} font-semibold text-center mt-4`}>
          {user.name}
        </h2>
        <p className={`${theme === "light" ? "text-gray-600" : "text-gray-400"} text-sm sm:text-base text-center mt-2`}>
          {user.email}
        </p>

        <div className="flex mt-6 justify-center items-center space-x-28">
          <p className={`text md:text-xl ${theme === "light" ? "text-gray-900" : "text-gray-200"} font-semibold`}>
            Standard reports are free !!
          </p>
        </div>
        <div className="flex mt-6 justify-center items-center space-x-28">
          <p className={`text-2xl md:text-3xl ${theme === "light" ? "text-gray-900" : "text-gray-200"} font-semibold`}>
            Advanced Credits: {user.credits.paid_credits}
          </p>
        </div>

        <p className="text-gray-500 text-center text-sm mt-5">
          Joined: {new Date(user.created_at).toDateString()}
        </p>
      </div>

      {/* Transaction History Section */}
      <div className={`w-full md:w-[90%] lg:w-[85%] mt-3 p-6 ${theme === "light" ? "md:bg-gray-50" : "bg-[#060b14]"} rounded-lg shadow-md`}>
        <h2 className={`text-base md:text-lg font-semibold ${theme === "light" ? "text-gray-800" : "text-gray-300"} mb-4 text-center`}>
          TRANSACTION HISTORY
        </h2>

        {transactions.length === 0 ? (
          <p className="text-center text-gray-500">No transactions data available.</p>
        ) : (
          <div className="space-y-4">
            {transactions.map((ts) => {
              const date = new Date(ts.created_at * 1000);
              const formattedDate = date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
              const formattedTime = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });

              return (
                <div key={ts._id} className={` ${theme === "light" ? "bg-white border border-gray-300" : "bg-[#09101f] border border-gray-400 "} hover:border-purple-600 transition-all duration-500 text-xs md:text-base relative flex items-center flex-wrap gap-x-6 gap-y-4 p-4 rounded-lg shadow-sm pb-10`}>
                  
                  {/* Status */}
                  <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex items-center flex-wrap gap-2`}>
                    <strong>Status:</strong>
                    <span className={`p-1 px-2 border-[0.5px] rounded-md font-semibold
                      ${ts.status === "paid" ? "text-green-800 bg-green-100" :
                        ts.status === "failed" ? "text-red-800 bg-red-100" :
                        ts.status === "cancelled" ? "text-blue-800 bg-blue-100" :
                        ts.status === "pending" ? "text-orange-800 bg-orange-100" :
                        "text-gray-600 bg-gray-200"}`}
                    >
                      {ts.status}
                    </span>
                  </p>

                  {/* Transaction ID (if available) */}
                  {ts.razorpay_payment_id && (
                    <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                      <strong>Transaction ID:</strong> {ts.razorpay_payment_id}
                    </p>
                  )}

                  {/* Order ID, Plan, Credits, Amount */}
                  <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                    <strong>Order ID:</strong> {ts.order_id}
                  </p>
                  <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                    <strong>Plan:</strong> {ts.plan_name}
                  </p>
                  <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                    <strong>Credits:</strong> {ts.credits}
                  </p>
                  <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                    <strong>Amount:</strong> {ts.amount} {ts.currency}
                  </p>

                  {/* Coupon (if available) */}
                  {ts.coupon_code && (
                    <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                      <strong>Coupon:</strong> {ts.coupon_code}
                    </p>
                  )}

                  {/* Payment Method (if available) */}
                  {ts.payment_method && (
                    <p className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} flex flex-wrap gap-2`}>
                      <strong>Payment Method:</strong> {ts.payment_method}
                    </p>
                  )}

                  {/* Date & Time - Properly Positioned */}
                  <div className="absolute bottom-2 left-4 w-full flex justify-start">
                    <p className="text-gray-500 text-xs md:text-base">
                      <strong>{formattedDate} | {formattedTime}</strong>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
