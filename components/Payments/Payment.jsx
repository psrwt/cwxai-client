"use client";  // Ensure this runs only on the client side

import { useEffect } from "react";
import axios from "axios";

const Payment = ({ orderData, onOrderCreated, handleCloseModal, onPaymentSuccess }) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

    useEffect(() => {
        if (!orderData) {
            const storedOrder = typeof window !== "undefined" ? sessionStorage.getItem("pendingOrder") : null;
            if (storedOrder) {
                const parsedOrder = JSON.parse(storedOrder);
                onOrderCreated(parsedOrder);
            }
        }

        if (orderData) {
            document.body.style.overflow = "hidden";
            handleCloseModal();
            showRazorpayCheckout();
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [orderData]);

    const showRazorpayCheckout = () => {
        const { key_id, order_id } = orderData;

        const options = {
            key: key_id,
            order_id: order_id,
            name: "CWxAI",
            description: "Product or Service Description",
            image: `${window.location.origin}/top_logo_cwxai.svg`,
            handler: async (response) => {
                try {
                    await axios.post(
                        `${process.env.NEXT_PUBLIC_BACKEND_URL}/verify/verify-payment`,
                        {
                            order_id: orderData.order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                            },
                        }
                    );
                } catch (error) {
                    console.error("Server payment failure", error);
                }
                pollForPaymentVerification(orderData.order_id);
            },
            modal: {
                ondismiss: async () => {
                    try {
                        await axios.post(
                            `${process.env.NEXT_PUBLIC_BACKEND_URL}/cancel/payment/mark-cancelled`,
                            { order_id: order_id },
                            {
                                headers: {
                                    "Content-Type": "application/json",
                                    Authorization: `Bearer ${token}`,
                                },
                            }
                        );
                    } catch (error) {
                        console.error("Failed to mark order as cancelled", error);
                    }
                    sessionStorage.removeItem("pendingOrder");
                    onOrderCreated(null);
                    document.body.style.overflow = "auto";
                },
            },
            theme: { color: "#8A2BE2" },
        };

        const razorpay = new window.Razorpay(options);

        razorpay.on("payment.failed", async (response) => {
            await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/payments/mark-failed`,
                {
                    order_id: order_id,
                    error_code: response.error.code,
                    error_description: response.error.description,
                    error_reason: response.error.reason,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
        });

        razorpay.open();
        pollForPaymentVerification(orderData.order_id);
    };

    const pollForPaymentVerification = async (orderId, retries = 10, delay = 3000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/verify/check-payment-status/${orderId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                // Assume the endpoint returns { status: "success", credits_added: <number> } on success
                if (res.data && res.data.status === "success") {
                    const successMessage = res.data.credits_added
                        ? `Payment successful! You received ${res.data.credits_added} credits!`
                        : "Payment successful!";

                    // Clear the pending order data on success
                    sessionStorage.removeItem('pendingOrder');
                    onPaymentSuccess(true, successMessage);
                    handleCloseModal();
                    return;
                }
                if (res.data && (res.data.status === "failed" || res.data.status === "cancelled")) {
                    onPaymentSuccess(false, "Payment failed or was cancelled.");
                    return;
                }
            } catch (err) {
                console.error("Error checking payment status:", err);
            }
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
        onPaymentSuccess(false, "Payment verification timeout. Please contact support.");
    };

    return null;
};

export default Payment;
