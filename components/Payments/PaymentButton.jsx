"use client";  // Ensure this runs only on the client side

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';  // Next.js navigation
import axios from 'axios';
import { useSearchParams } from 'next/navigation';


const PaymentButton = ({ planId, onOrderCreated, couponCode, onClose, notifySuccess, notifyError }) => {
    const { user } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const token = typeof window !== "undefined" ? localStorage.getItem('token') : null;
    const searchParams = useSearchParams();
    const returnUrl = searchParams.get("returnUrl");
    console.log("Return URL:", returnUrl);

    const handlePaymentClick = async () => {
        if (!user) {
            router.push('/signin');
            return;
        }
    
        if (loading) return; // prevent duplicate clicks
    
        try {
            setLoading(true);
            const createOrderResponse = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/create/create-order`,
                {
                    plan_id: planId,
                    coupon_code: couponCode,
                    user_name: user?.name,
                    user_email: user?.email,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    timeout: 10000,
                }
            );
    
            const responseData = createOrderResponse.data;
    
            if (responseData.message === "Free credits granted successfully!") {
                notifySuccess(`${responseData.message} You received ${responseData.credits_added} free credits!`);

                      // Redirect to returnUrl if it exists
                if (returnUrl) {

                    console.log("Redirecting to:", returnUrl);
                    // Slight delay to allow toast to show before redirect
                    setTimeout(() => {
                    router.push(returnUrl);
                    }, 1500); // 1.5 sec delay
                }
                onClose(); // ✅ close modal only for free plan
                return;
            }
    
            if (responseData.order_id) {
                // ✅ close modal *before* showing payment component
                onClose();
                await pollForOrderConfirmation(responseData.order_id);
                sessionStorage.setItem('pendingOrder', JSON.stringify(responseData));
            } else {
                throw new Error("Order creation response is missing order_id");
            }
    
        } catch (error) {
            console.error('Error creating order:', error);
            notifyError(error.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };
    

    const pollForOrderConfirmation = async (orderId, retries = 5, delay = 2000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const res = await axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/create/check-order/${orderId}`,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (res.data && res.data.status === "created") {
                    onOrderCreated(res.data);
                    return;
                }
            } catch (err) {
                console.error("Error checking order status:", err);
            }
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
        throw new Error("Order creation confirmation timeout. Please try again.");
    };

    return (
        <>
            <div className="flex justify-center items-center">
                <div className="relative inline-flex items-center justify-center gap-4 group">
                    <motion.div className="absolute inset-0 duration-1000 opacity-60 transition-all bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400 rounded-xl blur-lg filter group-hover:opacity-100 group-hover:duration-200" />
                    <motion.div
                        role="button"
                        className="group relative inline-flex items-center justify-center text-base rounded-xl bg-gray-900 px-4 sm:px-8 py-3 font-semibold text-white transition-all duration-200 hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 hover:shadow-gray-600/30"
                        title="payment"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <button onClick={handlePaymentClick} disabled={loading} className="w-full h-full flex items-center hover:cursor-pointer">
                            {!loading ? "Go to checkout" : "Processing..."}
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 10 10"
                                height="10"
                                width="10"
                                fill="none"
                                className="mt-0.5 ml-2 -mr-1 stroke-white stroke-2"
                            >
                                <path d="M0 5h7" className="transition opacity-0 group-hover:opacity-100"></path>
                                <path d="M1 1l4 4-4 4" className="transition group-hover:translate-x-[3px]"></path>
                            </svg>
                        </button>
                    </motion.div>
                </div>
            </div>
            {loading && <div className='text-center text-sm text-gray-800 mt-3'>(It may take up to 5 seconds to process)</div>}
        </>
    );
};

export default PaymentButton;
