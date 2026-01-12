import React, { useState, useEffect } from "react";
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, Briefcase, BarChart, Folder, HelpCircle } from "lucide-react";
import { Lightbulb, Target, LayoutDashboard, BarChart3, Settings, DollarSign, Users } from "lucide-react";
import AssistantLogo from '@/public/assets/images/homefeature_logo/AssistantLogo.svg';
import LogoAssistant from '@/public/assets/images/homefeature_logo/LogoAssistant.svg';
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import ToggleTheme from "./toggle/ToggleTheme";
import CwxaiLogo from "./Logo";

// A basic slugify function.
const slugify = (text) => {
  if (!text) return "";
  return text.toString().toLowerCase().trim().replace(/[\s\W-]+/g, "-");
};

// Returns a slug based on the venture's title if available; otherwise, uses the venture's _id.
const getVentureSlugLocal = (venture) => {
  if (!venture) return "";
  return venture.title ? slugify(venture.title) : venture._id;
};

const Sidebar = ({
  selectedVenture,
  ventures,
  finalReportGenerated, // boolean: true only when the final report is available
  onClearSelectedVenture,
  onCreateNewVenture,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const isVenturesRoute = router.pathname.startsWith("/ideas");
  const { user } = useAuth();

  const { theme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // Disable background scrolling
    } else {
      document.body.style.overflow = ""; // Enable background scrolling
    }
    return () => {
      document.body.style.overflow = ""; // Cleanup when unmounted
    };
  }, [isOpen]);

  // Close sidebar when clicking outside (for mobile).
  useEffect(() => {
    if (isOpen) {
      const handleClickOutside = (event) => {
        if (!event.target.closest(".sidebar-container")) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  // Base menu items.
  const baseMenu = [
    {
      name: "My Ideas",
      path: "/ideas",
      icon: <Briefcase size={18} />,
      type: "link",
    },
    {
      name: "Evaluate New Idea",
      path: "/ideas/new",
      icon: <BarChart size={18} />,
      type: "button",
    },
    {
      name: "Example Ideas",
      path: "/ideas/examples",
      icon: <Folder size={18} />,
      type: "link",
    },
    {
      name: "Help",
      path: "/ideas/help",
      icon: <HelpCircle size={18} />,
      type: "link",
    },
  ];

  // Venture-specific menu: render only if a venture is selected and finalReport is generated.
  const ventureMenu =
    selectedVenture && finalReportGenerated
      ? [
        {
          name: "Executive Overview",
          path: `/ideas/${selectedVenture.slug}/Executive-Overview`,
          icon: <LayoutDashboard size={18} />,
        },
        {
          name: "Strategic Insights",
          path: `/ideas/${selectedVenture.slug}/Strategic-Insights`,
          icon: <Lightbulb size={18} />,
        },
        {
          name: "Competitive Landscape",
          path: `/ideas/${selectedVenture.slug}/Competitive-Landscape`,
          icon: <BarChart3 size={18} />,
        },
        {
          name: "Strategy and Planning",
          path: `/ideas/${selectedVenture.slug}/Strategy-and-Planning`,
          icon: <Target size={18} />,
        },
        {
          name: "Product Development",
          path: `/ideas/${selectedVenture.slug}/Product-Development`,
          icon: <Settings size={18} />,
        },
        {
          name: "Financials",
          path: `/ideas/${selectedVenture.slug}/Financials`,
          icon: <DollarSign size={18} />,
        },
        {
          name: "Marketing and Customer Acquisition",
          path: `/ideas/${selectedVenture.slug}/Marketing-and-Customer-Acquisition`,
          icon: <Users size={18} className="mx-0.5" />,
        },
        // Include "ask AI" only if this venture is not a demo
        ...(!selectedVenture.isDemo
          ? [
            {
              name: (
                <span>Ask Your Doubts</span>
              ),
              path: `/ideas/${selectedVenture.slug}/chat`,
              // icon: <FileText size={18} />,
              icon: <img src={theme === "light" ? AssistantLogo.src : LogoAssistant.src} alt="Ask AI" className="w-5 h-5 relative right-1 white" />
            },
          ]
          : []),
      ]
      : [];

  const handleBaseItemClick = (callback) => {
    if (onClearSelectedVenture) onClearSelectedVenture();
    setIsOpen(false);
    if (callback) callback();
  };

  return (
    <>
      {/* Mobile Menu Button with white background */}
      {isVenturesRoute && (
        <button
          className="fixed top-4 left-4 z-50 md:hidden bg-white p-2 rounded shadow"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={24} />
        </button>
      )}

      {/* Mobile Center Logo with white background (only when sidebar is not expanded) */}
      {!isOpen && (
        <div className="md:hidden absolute top-3 left-1/2 transform -translate-x-1/2 z-40  p-2">
          <CwxaiLogo />
        </div>
      )}

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="absolute inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <div
        className={`${theme === "light" ? "bg-white border-gray-300" : "bg-[#060b14] border-gray-900"} border-r sidebar-container fixed top-0 left-0 h-full  w-64 sm:w-70 shadow-md p-3 z-50 transform transition-transform duration-300  ${isOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 flex flex-col`}
      >
        {/* Close Button for Mobile */}
        <div className="flex items-center mb-4">
          <button className="md:hidden" onClick={() => setIsOpen(false)}>
            <X className={`${theme === "light" ? "text-black" : "text-white"}`} size={24} />
          </button>
          <div className="relative left-1/4 mt-[1px]">
            <CwxaiLogo />
          </div>

          <div className="absolute right-2">
            <ToggleTheme />
          </div>
        </div>

        {/* Sidebar Menu - Scrollable Content */}
        <div className="overflow-y-auto thin-scrollbar flex-grow pb-15  ">
          <ul className="space-y-2 mx-2">
            {baseMenu.map((item) => (
              <li key={item.name}>
                {item.type === "link" ? (
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 p-2 rounded-lg  transition-all duration-200 ${router.pathname === item.path
                      ? "bg-purple-800 text-white"
                      : theme === "dark"
                        ? "text-white hover:bg-slate-800"
                        : "text-black hover:bg-gray-300"
                      }`}
                    onClick={() => handleBaseItemClick()}
                  >
                    {item.icon} {item.name}
                  </Link>
                ) : (
                  <button
                    className={`w-full text-left flex items-center gap-3 p-2 rounded-lg  transition-all duration-200 ${router.pathname === item.path
                      ? "bg-purple-800 text-white"
                      : theme === "dark"
                        ? "text-white hover:bg-slate-800"
                        : "text-black hover:bg-gray-300"
                      }`}
                    onClick={() => handleBaseItemClick(onCreateNewVenture)}
                  >
                    {item.icon} {item.name}
                  </button>
                )}
              </li>
            ))}

            {/* Venture-Specific Menu: Render only if a venture is selected AND finalReport is generated */}
            {selectedVenture && finalReportGenerated && (
              <>
                <hr className="border-gray-400 my-4" />
                <h3 className={`text-base sm:text-lg font-semibold ${theme === "light" ? "text-gray-800" : "text-gray-100"}`}>
                  {selectedVenture.title || selectedVenture._id || "Untitled"}
                </h3>
                {ventureMenu.map((item) => (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`flex text-sm items-center gap-3 p-2 rounded-lg font-semibold transition-all duration-200 ${router.pathname === item.path
                        ? "bg-purple-800 text-white"
                        : theme === "dark"
                          ? "text-white hover:bg-slate-800"
                          : "text-gray-700 hover:bg-gray-300"
                        }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.icon} {item.name}
                    </Link>
                  </li>
                ))}
              </>
            )}
          </ul>
        </div>

        {/* Profile Section - Fixed at the Bottom */}
        <div className={`${theme === "light" ? "bg-white" : "bg-[#060b14]"} w-full absolute bottom-0 left-0 right-0  overflow-hidden`}>
          <Link href="/profile">
            <div className={`${theme === "light" ? "hover:bg-gray-100 " : "hover:bg-slate-900"} flex items-center overflow-hidden w-[95%] space-x-2 border-[0.5px] border-gray-300 m-2 p-2 hover:cursor-pointer rounded-2xl`}>
              {user?.picture ? (
                <img
                  src={user?.picture}
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="50"
                  height="50"
                  viewBox="0 0 100 100"
                >
                  <path
                    d="M16.5,96c-1.736,0-3.368-0.676-4.596-1.904C10.676,92.868,10,91.236,10,89.5
                    c0-8.399,5.299-15.929,13.196-18.768l10.442-4.113c-1.799-2.709-2.942-5.958-3.668-9.011
                    c-1.639-0.618-1.669-2.528-2.873-3.907c-3.807-4.358-6.706-11.579-2.71-16.249c0.39-0.456,0.827-0.869,1.302-1.237
                    c-1.416-7.572-0.619-14.062,2.383-19.337c4.146-7.286,11.211-9.842,14.056-10.603c1.119-0.299,5.135-1.275,9.845-1.275
                    c7.938,0,12.125,2.782,14.332,5.704c4.739,1.818,8.327,4.93,10.441,9.082c2.909,5.712,2.483,12.156,1.646,16.479
                    c0.451,0.355,0.867,0.752,1.239,1.187c3.997,4.672,2.539,12.782-1.268,17.14c-1.139,1.303-2.518,2.287-4.052,2.912
                    c-0.607,2.866-1.739,6.223-3.843,9.156l10.385,4.09C88.72,73.578,94,81.101,94,89.5c0,3.584-2.916,6.5-6.5,6.5L16.5,96z"
                    opacity=".35"
                  ></path>
                  <path
                    fill="#f2f2f2"
                    d="M14.5,94c-1.736,0-3.368-0.676-4.596-1.904C8.676,90.868,8,89.236,8,87.5
                    c0-8.399,5.299-15.929,13.196-18.768l10.442-4.113c-1.799-2.709-3.112-1.638-4.316-3.017
                    c-3.807-4.358-5.264-12.469-1.268-17.139c0.39-0.456,0.827-0.869,1.302-1.237
                    c-1.416-7.572-0.619-14.062,2.383-19.337c4.146-7.286,11.211-9.842,14.056-10.603c1.119-0.299,5.135-1.275,9.845-1.275
                    c7.938,0,12.125,2.782,14.332,5.704c4.739,1.818,8.327,4.93,10.441,9.082c2.909,5.712,2.483,12.156,1.646,16.479
                    c0.451,0.355,0.867,0.752,1.239,1.187c3.997,4.672,2.539,12.782-1.268,17.14c-1.139,1.303-2.518,2.287-4.052,2.912
                    c-0.607,2.866-1.739,6.223-3.843,9.156l10.385,4.09C86.72,71.578,92,79.101,92,87.5c0,3.584-2.916,6.5-6.5,6.5L14.5,94z"
                  ></path>
                </svg>
              )}
              <div>
                <div className={`text-sm ${theme === "light" ? "text-black" : "text-gray-100"}`}>{user?.name}</div>
                <div className="text-xs text-gray-500">{user?.email}</div>
              </div>
            </div>
          </Link>
        </div>

        {/* Scrollbar Styling */}
        <style jsx>{`
          .thin-scrollbar::-webkit-scrollbar {
            width: 0px;
          }
          .thin-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
          }
          .thin-scrollbar::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 10px;
          }
          .thin-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
        `}</style>
      </div>
    </>
  );
};

export default Sidebar;