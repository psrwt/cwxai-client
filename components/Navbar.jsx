

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  User,
  LogOut,
  Briefcase,
  Star,
  Tag,
  Monitor,
} from "lucide-react";
import CwxaiLogo from "./Logo";
import ToggleTheme from "./toggle/ToggleTheme";
import DiscountBanner from "./Banner/DiscountBanner";
import LoadingBar from "react-top-loading-bar";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

const MOBILE_MENU_ITEM_CLASS = "flex items-center gap-2";
const ICON_SIZE = 20;
const USER_ICON_SIZE = 28;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileRef = useRef(null);
  const sidebarRef = useRef(null);
  const { user, logout } = useAuth();
  const loadingBarRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { theme } = useTheme(); // Get theme from context

  // Close profile dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Loading bar on route changes
  useEffect(() => {
    if (isInitialLoad) {
      setIsInitialLoad(false);
      return;
    }
    loadingBarRef.current.continuousStart();
    const timeoutId = setTimeout(() => {
      loadingBarRef.current.complete();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [pathname]);

  // Close mobile sidebar on clicking outside
  useEffect(() => {
    if (isMobileMenuOpen) {
      const handleOutsideClick = (event) => {
        if (sidebarRef.current && !event.target.closest(".sidebar-container")) {
          event.preventDefault();
          event.stopPropagation();
          closeMobileMenu();
        }
      };
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: false });
      return () => {
        document.removeEventListener("mousedown", handleOutsideClick);
        document.removeEventListener("touchstart", handleOutsideClick);
      };
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navigateAndCloseMobileMenu = (path) => {
    closeMobileMenu();
    loadingBarRef.current.continuousStart();
    router.push(path);
    const timeoutId = setTimeout(() => {
      loadingBarRef.current.complete();
    }, 500);
    return () => clearTimeout(timeoutId);
  };

  const renderMobileMenu = () => (
    <div
      ref={sidebarRef}
      className={`sidebar-container fixed top-0 left-0 h-full w-64 shadow-lg transform ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 ${theme === "light" ? "bg-white" : "bg-[#060b14]"}`}
    >
      <button
        className={`absolute top-4 right-4 ${theme === "light" ? "text-black" : "text-gray-200"}`}
        onClick={closeMobileMenu}
      >
        <X size={USER_ICON_SIZE} />
      </button>
      <div className="flex flex-col p-6 mt-12 space-y-6">
        {user && (
          <Link
            href="/ideas"
            className={`${MOBILE_MENU_ITEM_CLASS} ${theme === "light" ? "text-black" : "text-gray-200"}`}
            onClick={() => navigateAndCloseMobileMenu("/ideas")}
          >
            <Briefcase size={ICON_SIZE} /> My Ideas
          </Link>
        )}
        <Link
          href="/features"
          className={`${MOBILE_MENU_ITEM_CLASS} ${theme === "light" ? "text-black" : "text-gray-200"}`}
          onClick={() => navigateAndCloseMobileMenu("/features")}
        >
          <Star size={ICON_SIZE} /> Features
        </Link>
        <Link
          href="/plans"
          className={`${MOBILE_MENU_ITEM_CLASS} ${theme === "light" ? "text-black" : "text-gray-200"}`}
          onClick={() => navigateAndCloseMobileMenu("/plans")}
        >
          <Tag size={ICON_SIZE} /> Pricing
        </Link>
        <Link
          href="/live-demo"
          className={`${MOBILE_MENU_ITEM_CLASS} ${theme === "light" ? "text-black" : "text-gray-100"}`}
          onClick={() => navigateAndCloseMobileMenu("/live-demo")}
        >
          <Monitor size={ICON_SIZE} /> Live Demo
        </Link>
      </div>
    </div>
  );

  const renderProfileDropdown = () => (
    <div
      ref={profileRef}
      className={`fixed top-15 right-4 w-64 shadow-lg rounded-lg p-4 transform transition-all duration-200 ease-in-out z-50 ${isProfileDropdownOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
        } ${theme === "light" ? "bg-white" : "bg-[#060b14] border-[0.5px] border-gray-900"}`}
    >
      <div className={`border-b ${theme === "dark" && "border-gray-800"} pb-3 mb-3`}>
        <p className={`font-bold ${theme === "light" ? "text-black" : "text-gray-100"}`}>{user?.name}</p>
        <p className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>{user?.email}</p>
      </div>
      <div className="space-y-1">
        <Link
          href="/profile"
          className={`flex items-center p-2 rounded-md transition-all duration-200 ${pathname === "/profile"
              ? "bg-purple-800 text-white"
              : theme === "dark"
                ? "text-white hover:bg-slate-800"
                : "text-black hover:bg-gray-300"
            }`}
        >
          <User className="mr-2" size={ICON_SIZE} /> Profile
        </Link>
        <button
          onClick={logout}
          className={`flex items-center w-full p-2 rounded-md hover:cursor-pointer transition-all duration-200 ${theme === "light" ? "text-red-500 hover:bg-gray-50" : "text-red-500 hover:bg-[#282a2c]"
            }`}
        >
          <LogOut className="mr-2" size={ICON_SIZE} /> Log Out
        </button>
      </div>
    </div>
  );

  const renderDesktopNavigation = () => (
    <div className="hidden md:flex gap-10 items-center mx-auto">
      {user && (
        <Link
          href="/ideas"
          className={`${theme === "light" ? "text-gray-800 hover:text-gray-700" : "text-gray-200 hover:text-gray-300"
            }`}
          onClick={() => {
            loadingBarRef.current.continuousStart();
            router.push("/ideas");
          }}
        >
          My Ideas
        </Link>
      )}
      <Link
        href="/features"
        className={`${theme === "light" ? "text-gray-800 hover:text-gray-700" : "text-gray-200 hover:text-gray-300"
          }`}
        onClick={() => {
          loadingBarRef.current.continuousStart();
          router.push("/features");
        }}
      >
        Features
      </Link>
      <Link
        href="/plans"
        className={`${theme === "light" ? "text-gray-800 hover:text-gray-700" : "text-gray-200 hover:text-gray-300"
          }`}
        onClick={() => {
          loadingBarRef.current.continuousStart();
          router.push("/plans");
        }}
      >
        Pricing
      </Link>
      <Link
        href="/live-demo"
        className={`${theme === "light" ? "text-gray-800 hover:text-gray-700" : "text-gray-200 hover:text-gray-300"
          }`}
        onClick={() => {
          loadingBarRef.current.continuousStart();
          router.push("/live-demo");
        }}
      >
        Live Demo
      </Link>
    </div>
  );

  const renderAuthButtons = () => (
    <div className="flex items-center gap-3 sm:gap-5 relative right-5 md:right-10">
      <ToggleTheme />
      {user ? (
        <div onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
          <img
            src={user.picture}
            alt="Profile"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full mx-auto hover:cursor-pointer"
          />
        </div>
      ) : (
        <Link href="/signin">
          <User className={`sm:hidden h-6 ${theme === "light" ? "text-gray-900" : "text-gray-100"}`} />
          <div
            className={`hidden sm:block ${theme === "light" ? "bg-gray-900 hover:bg-gray-800 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-900"
              } hover:cursor-pointer py-2 px-3 text-sm rounded focus:outline-none focus:shadow-outline`}
          >
            Get Started
          </div>
        </Link>
      )}
    </div>
  );

  return (
    <>
      <nav
        className={`${theme === "light" ? "bg-white" : "bg-[#060b14]"} h-[65px] pt-2 flex sticky top-0 w-full z-50`}
      >
        <LoadingBar
          color="linear-gradient(to right, #8e2de2, #4a00e0)"
          ref={loadingBarRef}
          shadow={true}
          height={4}
        />
        <div className="w-full flex items-center justify-between">
          {/* Mobile Menu Button - Left */}
          <button
            className="md:hidden text-black relative left-5"
            onClick={toggleMobileMenu}
          >
            <Menu
              size={USER_ICON_SIZE}
              className={`${theme === "light" ? "text-black" : "text-gray-100"}`}
            />
          </button>

          {/* Logo - Center */}
          <div className="md:relative md:left-18">
            <CwxaiLogo />
          </div>

          {/* Desktop Navigation Links - Center */}
          {renderDesktopNavigation()}

          {/* Right Side: Either Profile Icon or Login/Signup */}
          <div>{renderAuthButtons()}</div>
        </div>

        {/* Mobile Slide-in Menu */}
        {renderMobileMenu()}

        {/* Mobile Profile Dropdown Menu (shown only when user is logged in) */}
        {user && renderProfileDropdown()}
      </nav>

      <DiscountBanner />
    </>
  );
};

export default Navbar;