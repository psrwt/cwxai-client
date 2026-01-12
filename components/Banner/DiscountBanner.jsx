"use client"; // Ensures it's only executed on the client side

import Link from "next/link";

const DiscountBanner = () => {
    return (
        <div className="flex items-center justify-center px-2 mt-3">
            <div className="bg-gradient-to-r from-purple-600 to-violet-500 px-3 py-2 rounded-lg text-white text-center font-semibold">
                {/* Full text for larger screens */}
                <span className="hidden md:inline">
                    🔥 Limited-Time Offer! Use coupon{" "}
                    <span className="font-bold text-gray-200 bg-black p-1 rounded-md">LAUNCH30</span> at checkout and enjoy{" "}
                    <span className="font-bold text-lg">30% OFF</span> on all plans.
                </span>

                {/* Short text for mobile screens */}
                <span className="inline md:hidden text-sm">
                    🔥 Use code{" "}
                    <span className="font-bold text-gray-200 bg-black p-1 rounded-md">LAUNCH30</span> for{" "}
                    <span className="font-bold">30% OFF!</span>
                </span>

                <Link href="/plans" className="hidden sm:inline">
                    <button className="text-gray-700 bg-gray-50 p-1 rounded-md ml-2 transition-transform duration-300 hover:scale-95">
                        View Plans
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default DiscountBanner;
