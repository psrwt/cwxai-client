import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";
import { motion } from "framer-motion";
import Bubble from "@/components/animation/Bubble";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

function SignIn() {
  const { user, login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { theme } = useTheme();

  useEffect(() => {
    // If user is already logged in and there's no redirect query parameter, redirect to /ideas
    if (user && !searchParams.get("from")) {
      router.push("/ideas");
    }
  }, [user, router, searchParams]);

  // Handle Google login success
  const handleGoogleLogin = async (response) => {
    const { credential } = response; // Google ID token
    console.log(process.env.NEXT_PUBLIC_BACKEND_URL)
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/google-login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: credential }),
        }
      );

      if (res.ok) {
        const userData = await res.json();
        login(userData); // Save user data to context

        // Determine redirect path (from query parameter "from" or default to "/plans")
        const redirectPath = searchParams.get("from") || "/ideas";

        if (userData.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push(redirectPath);
        }
      } else {
        console.error("Google login failed");
      }
    } catch (error) {
      console.error("Google login error:", error);
    }
  };

  return (
    <div className="flex items-center justify-center h-[calc(100vh-58px)]">
      <Bubble length={35} />
      <motion.div
        className={`${
          theme === "light"
            ? "bg-white border-purple-100 shadow-xl shadow-purple-200"
            : "bg-[#0c1525] border-gray-700 shadow-md shadow-gray-800"
        } mx-10 p-8 rounded-xl border-[0.1px] w-96 max-w-md`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2
          className={`text-3xl font-semibold text-center mb-6 ${
            theme === "light" ? "text-gray-800" : "text-gray-300"
          }`}
        >
          Sign In
        </h2>
        <div className="mt-6 text-center">
          <div className="w-full max-w-xs mx-auto flex justify-center items-center">
            <div style={{ display: "inline-block" }}>
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={() => console.log("Google Login Failed")}
                useOneTap
                text="signin_with"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default SignIn;
