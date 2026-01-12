"use client"; // Required for Next.js client components

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import CwxaiLogo from "../Logo";

// Image paths from the public folder.
const LinkedinLogo = "/assets/images/social_logo/linkedin.png";
const MailLogo = "/assets/images/social_logo/gmail.png";
const TwitterLogo = "/assets/images/social_logo/twitter.png";
const InstagramLogo = "/assets/images/social_logo/instagram2.png";

const Footer = () => {
  const { theme } = useTheme();

  const textColorClass = theme === "light" ? "text-gray-500" : "text-gray-300";
  const borderColorClass = theme === "light" ? "border-gray-300" : "border-gray-700";
  const bgColorClass = theme === "light" ? "bg-white" : "bg-[#060b14]";
  const shadowColorClass =
    theme === "light"
      ? "shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1),0_-2px_4px_-1px_rgba(0,0,0,0.06)]"
      : "shadow-[0_-4px_6px_-1px_rgba(255,255,255,0.1),0_-2px_4px_-1px_rgba(255,255,255,0.06)]";

  const hoverTextColorClass = theme === "light" ? "hover:text-purple-500" : "hover:text-purple-300";

  return (
    <div className={`${bgColorClass} ${shadowColorClass} py-2 md:py-4`}>
      <div className="container mx-auto text-center">
        <div className={`sm:flex sm:justify-between items-center mb-8 border-b ${borderColorClass}`}>
          {/* Logo and Company Name */}
          <div className="flex justify-center sm:ml-5 mb-2 md:mb-3">
            <CwxaiLogo />
          </div>

          {/* Links */}
          <div className="sm:flex items-center sm:space-x-4 my-4 mx-2">
            <div className="flex justify-center space-x-4">
              <Link href="/plans" className={`${textColorClass} ${hoverTextColorClass} text-sm md:text-base`}>
                Pricing
              </Link>
              <Link href="/" className={`${textColorClass} ${hoverTextColorClass} text-sm md:text-base`}>
                Terms and conditions
              </Link>
            </div>
            <div className="flex justify-center space-x-4">
              <Link href="/" className={`${textColorClass} ${hoverTextColorClass} text-sm md:text-base`}>
                Privacy policy
              </Link>
              <Link href="/" className={`${textColorClass} ${hoverTextColorClass} text-sm md:text-base`}>
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-4">
          {/* Copyright */}
          <div className={`${textColorClass} mb-4 md:mb-6 text-xs md:text-sm`}>
            © Copyright 2025. All Rights Reserved by CWxAI.
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center space-x-4">
            <a href="https://www.linkedin.com/in/surajintellact/" target="_blank" rel="noopener noreferrer">
              <Image className="h-max md:h-7 hover:scale-110 transition-all duration-300" src={LinkedinLogo} alt="LinkedIn" width={28} height={28} />
            </a>
            <a href="mailto:admin@codewhy.in" target="_blank" rel="noopener noreferrer">
              <Image className="h-max md:h-7 hover:scale-110 transition-all duration-300" src={MailLogo} alt="Email" width={28} height={28} />
            </a>
            <a href="https://instagram.com/cwxai.in" target="_blank" rel="noopener noreferrer">
              <Image className="h-max md:h-7 hover:scale-110 transition-all duration-300" src={InstagramLogo} alt="Instagram" width={28} height={28} />
            </a>
            <a href="https://x.com/surajintellect" target="_blank" rel="noopener noreferrer">
              <Image className="h-max md:h-7 hover:scale-110 transition-all duration-300" src={TwitterLogo} alt="Twitter" width={28} height={28} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
