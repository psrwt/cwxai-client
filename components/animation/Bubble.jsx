"use client"; // Ensures it runs only on the client side

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Bubble({ length }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth <= 767);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const getBubbleSize = () => (isMobile ? 5 + Math.random() * 5 + "px" : 8 + Math.random() * 7 + "px");

  return (
    <div className="fixed inset-0 overflow-hidden -z-20">
      <div className="bg-circles h-full w-full relative">
        {Array.from({ length }).map((_, index) => {
          const x = Math.random() * 100 + "%"; // Random X position
          const y = Math.random() * 100 + "%"; // Random Y position
          const size = getBubbleSize();

          return (
            <motion.span
              key={index}
              className="absolute bg-white rounded-full opacity-50"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: Math.random() * 2 + 1, repeat: Infinity, repeatType: "reverse" }}
              style={{
                left: x,
                top: y,
                width: size,
                height: size,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
