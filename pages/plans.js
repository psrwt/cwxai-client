import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import PlanCard from "@/components/Payments/PlanCard";
import ConfirmModal from "@/components/Payments/ConfirmModal";
import Payment from "@/components/Payments/Payment";
import PlanTable from "@/components/Payments/PlanTable";
import FaqSection from "@/components/Payments/faqsection";
import data from "@/Data/data";
import Footer from "@/components/Home/Footer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/router";


const Page = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentFailure, setPaymentFailure] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { theme } = useTheme();

  const router = useRouter();
  const { returnUrl } = router.query;

  // console.log("Return URL:", returnUrl);


  const notifySuccess = (message) =>
    toast.success(message, {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progess: undefined,
      theme: "light",
    });

  const notifyError = (message) =>
    toast.error(message, {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progess: undefined,
      theme: "light",
    });

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/get/plans`, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch plans (status ${response.status})`);
        }

        const data = await response.json();
        if (!data?.plans || !Array.isArray(data.plans)) {
          throw new Error("Invalid plans data received.");
        }

        setPlans(data.plans);
      } catch (error) {
        setError(error.message);
        notifyError(error.message);
        console.error("Error fetching plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handleOpenModal = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedPlan(null);
    setIsModalOpen(false);
  };

  const handleOrderCreated = (orderData) => {
    // setSelectedPlan(null);
    // setIsModalOpen(false);
    setOrderData(orderData);
  };

  const handlePaymentStatus = (isSuccess, message = null) => {
    if (isSuccess) {
      setPaymentSuccess(true);
      setPaymentFailure(false);
      notifySuccess(message || "Payment Successful! Go to Dashboard");

      // Redirect to returnUrl if it exists
      if (returnUrl) {

        console.log("Redirecting to:", returnUrl);
        // Slight delay to allow toast to show before redirect
        setTimeout(() => {
          router.push(returnUrl);
        }, 1500); // 1.5 sec delay
      }
    } else {
      setPaymentFailure(true);
      setPaymentSuccess(false);
      notifyError(message || "Payment Failed. Please try again.");
    }

    setOrderData(null);
  };

  return (
    <motion.div
      className="mt-6 md:mt-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <ToastContainer />

      {loading ? (
        <div className="text-center py-20 text-lg font-medium text-gray-500">
          Loading plans...
        </div>
      ) : error ? (
        <div className="text-center py-20 text-red-500 text-lg font-semibold">
          OOPS! Something went wrong: {error}
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center py-20 text-gray-500 text-lg">
          No plans available at the moment.
        </div>
      ) : orderData ? (
        <Payment
          orderData={orderData}
          onOrderCreated={handleOrderCreated}
          handleCloseModal={handleCloseModal}
          onPaymentSuccess={handlePaymentStatus}
        />
      ) : (
        <>
          {/* Header */}
          <motion.header
            className="text-center mb-10 md:mb-6"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className={`text-2xl sm:text-4xl md:mb-4 font-bold md:font-extrabold ${theme === "light" ? "text-gray-900" : "text-gray-100"
                }`}
            >
              Subscription plans
            </h1>
            <p
              className={`mt-2 text-sm md:text-lg ${theme === "light" ? "text-gray-500" : "text-gray-300"
                }`}
            >
              Research plans that evolve with your needs.
            </p>
          </motion.header>

          {/* Plan Cards */}
          <motion.div
            className="mt-10 md:mt-12 md:mx-10 lg:mx-auto lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-screen-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {plans.map((plan) => (
              <motion.div
                key={plan?.id || plan?.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <PlanCard
                  plan={plan}
                  onOpenModal={handleOpenModal}
                  confirmModalShow={false}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Table and FAQ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <PlanTable />
          </motion.div>

          <motion.div
            className="mt-10 mb-4 mx-4 py-6 md:py-10 px-4 sm:px-6 lg:px-8 rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <FaqSection faqData={data.faqPricingPage} />
          </motion.div>

          <Footer />
        </>
      )}

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        plan={selectedPlan}
        onOrderCreated={handleOrderCreated}
        notifySuccess={notifySuccess}
        notifyError={notifyError}
      />
    </motion.div>
  );
};

export default Page;
