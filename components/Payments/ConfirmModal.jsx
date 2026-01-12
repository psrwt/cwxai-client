"use client"; // Ensure this runs on the client side

import React, { useState, useEffect, useRef, useCallback } from "react";
import PaymentButton from "./PaymentButton";
import PlanCard from "./PlanCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const ConfirmModal = ({ isOpen, onClose, plan, onOrderCreated, notifySuccess, notifyError }) => {
    const modalRef = useRef(null);
    const [token, setToken] = useState(null);
    const [couponCode, setCouponCode] = useState("");
    const [couponStatus, setCouponStatus] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [discount, setDiscount] = useState(null);

    // Fetch token from localStorage safely in useEffect
    useEffect(() => {
        setToken(localStorage.getItem("token"));
    }, []);

    // Close modal on outside click
    const handleClickOutside = useCallback((event) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
            onClose();
        }
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            document.body.style.overflow = "hidden";
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
            document.body.style.overflow = "";
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.body.style.overflow = "";
        };
    }, [isOpen, handleClickOutside]);

    // Reset modal state when it closes
    useEffect(() => {
        if (!isOpen) {
            setCouponCode("");
            setCouponStatus(null);
            setDiscount(null);
        }
    }, [isOpen]);

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            setCouponStatus({ success: false, message: "Please enter a coupon code." });
            notifyError("Please enter a coupon code.");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/coupon/validate-coupon`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    coupon_code: couponCode,
                    original_price: plan.price,
                    plan_id: plan.planId,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setDiscount({
                    discountAmount: data.discount_amount,
                    discountPercentage: data.discount_percentage,
                    finalPrice: data.final_price,
                });
                setCouponStatus({ success: true, message: "Coupon Applied!" });
                notifySuccess("Coupon Applied Successfully!");
            } else {
                setCouponStatus({ success: false, message: data.error || "Invalid coupon code." });
                setCouponCode("");
                setDiscount(null);
            }
        } catch {
            setCouponStatus({ success: false, message: "Error validating coupon. Please try again." });
            setCouponCode("");
            setDiscount(null);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemoveCoupon = () => {
        setCouponCode("");
        setDiscount(null);
        setCouponStatus(null);
        notifySuccess("Coupon removed!");
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-opacity-40 h-full w-full backdrop-blur-sm flex justify-center items-center z-50 overflow-y-auto"
        >
            <motion.div
                ref={modalRef}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-white border border-purple-100 rounded-2xl py-5 sm:p-6 w-full sm:max-w-lg shadow-2xl relative overflow-y-auto"
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 text-gray-600 text-2xl font-bold hover:text-red-500 transition"
                >
                    ×
                </button>
                <h1 className="text-center text-xl mb-4 font-semibold">Confirm Your Plan</h1>

                <PlanCard plan={plan} confirmModalShow={true} />

                {discount ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="mt-6"
                    >
                        <div className="flex items-center border mx-6 sm:mx-0 border-green-500 rounded-2xl p-3 my-2.5">
                            <div className="font-bold">{couponCode} <span className="font-medium">applied</span></div>
                            <div className="text-md text-gray-600 text-start">
                                -${discount.discountAmount} ({discount.discountPercentage}% off)
                            </div>
                            <div className="ml-auto text-red-700 hover:text-red-500 cursor-pointer" onClick={handleRemoveCoupon}>Remove</div>
                        </div>

                        <div className="text-center">
                            <div className="text-gray-900">Original Price: <span className="line-through text-red-400">${plan.price}</span></div>
                            <div className="text-xl text-green-600">New Price: <span className="font-semibold">${discount.finalPrice}</span></div>
                            <div className="text-sm text-gray-500">You Save ${discount.discountAmount}</div>
                        </div>
                    </motion.div>
                ) : (
                    <div className="mt-5 mx-6 lg:mx-0">
                        <div className="block text-md mb-2 text-black">Promo code / coupon</div>
                        <div className="flex gap-2 items-center">
                            <input
                                type="text"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                className="w-full bg-white placeholder:text-slate-400 text-slate-700 text-md border border-gray-300 rounded-md px-3 py-2 sm:py-3 transition focus:outline-none focus:border-indigo-400 hover:border-slate-300 shadow-sm"
                                placeholder="DISCOUNT50"
                            />
                            <button
                                type="button"
                                className="bg-indigo-700 text-white px-4 py-2 sm:py-3 border border-indigo-600 text-md font-medium rounded-md hover:bg-indigo-600 focus:outline-none focus:border-2 focus:border-indigo-900"
                                onClick={handleApplyCoupon}
                                disabled={isLoading}
                            >
                                {isLoading ? "Checking..." : "Apply"}
                            </button>
                        </div>
                        {couponStatus && (
                            <div className={`mt-2 text-sm flex items-center ${couponStatus.success ? 'text-green-600' : 'text-red-600'}`}>
                                {!couponStatus.success && <FontAwesomeIcon icon={faExclamationCircle} className="mr-1" />}
                                <span>{couponStatus.message}</span>
                            </div>
                        )}
                    </div>
                )}

                <div className="mt-6">
                    <PaymentButton
                        planId={plan.planId}
                        onOrderCreated={onOrderCreated}
                        couponCode={couponCode}
                        onClose={onClose}
                        notifySuccess={notifySuccess}
                        notifyError={notifyError}
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ConfirmModal;
