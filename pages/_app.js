import { useEffect } from "react";
import "@/styles/globals.css";
import "@/styles/index.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/router";

function AppContent({ Component, pageProps }) {
  const { theme } = useTheme();
  const router = useRouter();

  // useEffect(() => {
  //   // Apply theme to the <html> element
  //   document.documentElement.className = theme === "light" ? "bg-white" : "bg-[#060b14]";
  // }, [theme]);

  useEffect(() => {
    // Remove any element with data-next-badge attribute
    const badges = document.querySelectorAll("[data-next-badge]");
    badges.forEach((badge) => badge.remove());
  }, []);

  // Hide navbar on specific routes.
  const hideNavbarRoutes = ["/ideas"];
  const shouldHideNavbar = hideNavbarRoutes.some((route) => router.pathname.startsWith(route));

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      <Component {...pageProps} />
    </>
  );
}

function MyApp({ Component, pageProps }) {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <AuthProvider>
        <ThemeProvider>
          <AppContent Component={Component} pageProps={pageProps} />
        </ThemeProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default MyApp;

