import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import { Eye, Flower2, Lock, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const { login, clear, identity, isLoggingIn, isLoginError } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: "/" });
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
        data-ocid="login.panel"
      >
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "#B9A7DD" }}
          >
            <Flower2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold" style={{ color: "#2E2A3A" }}>
            Welcome to InnerBloom
          </h1>
          <p className="mt-2 text-sm" style={{ color: "#6E6A7A" }}>
            Your private, calming mental wellness companion.
          </p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList
            className="w-full mb-6 rounded-full p-1"
            style={{ backgroundColor: "#E9E6DF" }}
          >
            <TabsTrigger
              value="login"
              className="flex-1 rounded-full text-sm"
              data-ocid="login.tab"
            >
              Sign In
            </TabsTrigger>
            <TabsTrigger
              value="signup"
              className="flex-1 rounded-full text-sm"
              data-ocid="login.tab"
            >
              Create Account
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <div
              className="bg-white rounded-2xl border p-8 shadow-card"
              style={{ borderColor: "#E9E6DF" }}
            >
              <h2
                className="text-xl font-bold mb-2"
                style={{ color: "#2E2A3A" }}
              >
                Sign in securely
              </h2>
              <p className="text-sm mb-6" style={{ color: "#6E6A7A" }}>
                InnerBloom uses Internet Identity — a privacy-first,
                passwordless authentication system. No email, no password, no
                personal data stored.
              </p>

              {isLoginError && (
                <p
                  className="text-sm mb-4 text-center"
                  style={{ color: "#e87a6a" }}
                  data-ocid="login.error_state"
                >
                  Sign-in was cancelled or failed. Please try again.
                </p>
              )}

              <Button
                type="button"
                onClick={login}
                disabled={isLoggingIn}
                className="w-full rounded-full py-3 text-white font-semibold border-0"
                style={{ backgroundColor: "#98B6A4" }}
                data-ocid="login.submit_button"
              >
                {isLoggingIn
                  ? "Opening sign-in window..."
                  : "Sign in with Internet Identity"}
              </Button>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { icon: Shield, text: "100% Private" },
                  { icon: Eye, text: "No tracking" },
                  { icon: Lock, text: "Secure" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="text-center">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1"
                      style={{ backgroundColor: "#ede5f5" }}
                    >
                      <Icon className="w-4 h-4" style={{ color: "#B9A7DD" }} />
                    </div>
                    <p className="text-xs" style={{ color: "#6E6A7A" }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="signup">
            <div
              className="bg-white rounded-2xl border p-8 shadow-card"
              style={{ borderColor: "#E9E6DF" }}
            >
              <h2
                className="text-xl font-bold mb-2"
                style={{ color: "#2E2A3A" }}
              >
                Create your account
              </h2>
              <p className="text-sm mb-6" style={{ color: "#6E6A7A" }}>
                Getting started is easy. InnerBloom uses Internet Identity —
                your data stays with you, fully private and anonymous.
              </p>

              <Button
                type="button"
                onClick={login}
                disabled={isLoggingIn}
                className="w-full rounded-full py-3 text-white font-semibold border-0"
                style={{ backgroundColor: "#B9A7DD" }}
                data-ocid="login.submit_button"
              >
                {isLoggingIn
                  ? "Setting up..."
                  : "Create Account with Internet Identity"}
              </Button>

              <p
                className="text-xs text-center mt-4"
                style={{ color: "#6E6A7A" }}
              >
                By signing up, you agree to keep your wellness journey private
                and personal.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {identity && (
          <div className="mt-4 text-center">
            <p className="text-sm mb-2" style={{ color: "#6E6A7A" }}>
              You are signed in.
            </p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clear}
              className="text-sm"
              style={{ color: "#6E6A7A" }}
            >
              Sign out
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
