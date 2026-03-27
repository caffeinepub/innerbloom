import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useLogMood, useUserProfile } from "../hooks/useQueries";

const moods = [
  { score: 1n, label: "Struggling", emoji: "😞" },
  { score: 2n, label: "Low", emoji: "😔" },
  { score: 3n, label: "Okay", emoji: "😐" },
  { score: 4n, label: "Good", emoji: "🙂" },
  { score: 5n, label: "Great", emoji: "😄" },
];

export default function HomePage() {
  const { identity } = useInternetIdentity();
  const { data: profile } = useUserProfile();
  const logMood = useLogMood();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodLogged, setMoodLogged] = useState(false);

  const name = profile?.name || (identity ? "Friend" : "there");

  async function handleMoodSelect(mood: (typeof moods)[0]) {
    setSelectedMood(Number(mood.score));
    if (!identity) {
      toast.info("Please sign in to save your mood.");
      return;
    }
    try {
      await logMood.mutateAsync({
        score: mood.score,
        moodLabel: mood.label,
        note: null,
      });
      setMoodLogged(true);
      toast.success(`Mood logged: ${mood.emoji} ${mood.label}`);
    } catch {
      toast.error("Couldn't save mood right now.");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl overflow-hidden mb-8 relative"
        style={{
          background:
            "linear-gradient(135deg, #e8f5ee 0%, #ede5f5 50%, #fceee8 100%)",
        }}
        data-ocid="home.section"
      >
        <div className="flex flex-col md:flex-row items-center gap-6 p-8 md:p-12">
          <div className="flex-1">
            <p
              className="text-sm font-medium mb-2"
              style={{ color: "#98B6A4" }}
            >
              Your safe space
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold leading-tight mb-4"
              style={{ color: "#2E2A3A" }}
            >
              Welcome to InnerBloom,
              <br />
              <span style={{ color: "#B9A7DD" }}>{name}.</span>
            </h1>
            <p className="text-base mb-6 max-w-md" style={{ color: "#6E6A7A" }}>
              A calm, private space to track your emotions, practice
              mindfulness, and find support whenever you need it.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link to="/chat">
                <Button
                  type="button"
                  className="rounded-full px-6 text-white border-0"
                  style={{ backgroundColor: "#98B6A4" }}
                  data-ocid="home.primary_button"
                >
                  Chat with Bloom <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/tracker">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full px-6 border"
                  style={{
                    borderColor: "#B9A7DD",
                    color: "#B9A7DD",
                    backgroundColor: "transparent",
                  }}
                  data-ocid="home.secondary_button"
                >
                  Track Mood
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-80">
            <img
              src="/assets/generated/hero-landscape.dim_800x400.png"
              alt="Serene pastel landscape with rolling hills and soft sky"
              className="rounded-2xl w-full object-cover shadow-md"
              style={{ maxHeight: 220 }}
            />
          </div>
        </div>
      </motion.section>

      {/* Today's mood check */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-white rounded-2xl border p-6 mb-8 shadow-card"
        style={{ borderColor: "#E9E6DF" }}
        data-ocid="mood.section"
      >
        <h2 className="text-xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
          How are you feeling today?
        </h2>
        <p className="text-sm mb-5" style={{ color: "#6E6A7A" }}>
          Take a moment to check in with yourself.
        </p>
        {moodLogged ? (
          <div className="text-center py-4">
            <p className="text-2xl mb-2">✨</p>
            <p className="font-semibold" style={{ color: "#98B6A4" }}>
              Thanks for checking in! Keep it up.
            </p>
          </div>
        ) : (
          <div className="flex gap-3 flex-wrap">
            {moods.map((mood, i) => (
              <button
                type="button"
                key={mood.label}
                onClick={() => handleMoodSelect(mood)}
                className="flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all hover:scale-105"
                style={{
                  backgroundColor: [
                    "#fce8e8",
                    "#fde8ce",
                    "#fefce8",
                    "#e8f5ee",
                    "#e8eefe",
                  ][i],
                  borderColor:
                    selectedMood === Number(mood.score)
                      ? "#B9A7DD"
                      : "transparent",
                }}
                data-ocid={`mood.button.${i + 1}`}
              >
                <span className="text-3xl">{mood.emoji}</span>
                <span
                  className="text-xs font-medium"
                  style={{ color: "#6E6A7A" }}
                >
                  {mood.label}
                </span>
              </button>
            ))}
          </div>
        )}
      </motion.section>

      {/* Feature Cards Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8"
      >
        <Link to="/chat" className="no-underline" data-ocid="home.chat.card">
          <div
            className="bg-white rounded-2xl border p-6 shadow-card hover:shadow-card-hover transition-shadow h-full group"
            style={{ borderColor: "#E9E6DF" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: "#ede5f5" }}
            >
              <MessageCircle className="w-6 h-6" style={{ color: "#B9A7DD" }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: "#2E2A3A" }}>
              Chat with Bloom
            </h3>
            <p className="text-sm" style={{ color: "#6E6A7A" }}>
              Talk about what's on your mind. Bloom is here to listen and offer
              gentle support.
            </p>
            <p
              className="text-sm font-medium mt-3 flex items-center gap-1 group-hover:gap-2 transition-all"
              style={{ color: "#B9A7DD" }}
            >
              Start chatting <ArrowRight className="w-4 h-4" />
            </p>
          </div>
        </Link>

        <Link
          to="/activities"
          className="no-underline"
          data-ocid="home.activities.card"
        >
          <div
            className="bg-white rounded-2xl border p-6 shadow-card hover:shadow-card-hover transition-shadow h-full group"
            style={{ borderColor: "#E9E6DF" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: "#e8f5ee" }}
            >
              <Wind className="w-6 h-6" style={{ color: "#98B6A4" }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: "#2E2A3A" }}>
              Self-Care Activities
            </h3>
            <p className="text-sm" style={{ color: "#6E6A7A" }}>
              Breathing exercises, meditation timers, and stress-relief
              practices to calm your mind.
            </p>
            <p
              className="text-sm font-medium mt-3 flex items-center gap-1 group-hover:gap-2 transition-all"
              style={{ color: "#98B6A4" }}
            >
              Explore <ArrowRight className="w-4 h-4" />
            </p>
          </div>
        </Link>

        <Link
          to="/dashboard"
          className="no-underline"
          data-ocid="home.dashboard.card"
        >
          <div
            className="bg-white rounded-2xl border p-6 shadow-card hover:shadow-card-hover transition-shadow h-full group"
            style={{ borderColor: "#E9E6DF" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: "#fceee8" }}
            >
              <Activity className="w-6 h-6" style={{ color: "#F1C1AE" }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: "#2E2A3A" }}>
              Your Progress
            </h3>
            <p className="text-sm" style={{ color: "#6E6A7A" }}>
              Track your wellness journey with mood trends, streaks, and
              activity milestones.
            </p>
            <p
              className="text-sm font-medium mt-3 flex items-center gap-1 group-hover:gap-2 transition-all"
              style={{ color: "#F1C1AE" }}
            >
              View dashboard <ArrowRight className="w-4 h-4" />
            </p>
          </div>
        </Link>
      </motion.div>

      {/* AI Chat Banner */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{
          background: "linear-gradient(135deg, #B9A7DD22 0%, #B9A7DD44 100%)",
          border: "1px solid #B9A7DD55",
        }}
        data-ocid="home.chat.section"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5" style={{ color: "#B9A7DD" }} />
            <span className="text-sm font-medium" style={{ color: "#B9A7DD" }}>
              AI Support
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#2E2A3A" }}>
            Need someone to talk to?
          </h2>
          <p className="text-sm" style={{ color: "#6E6A7A" }}>
            Bloom is available 24/7. Share how you're feeling — no judgment,
            just support.
          </p>
        </div>
        <Link to="/chat">
          <Button
            type="button"
            className="rounded-full px-8 py-3 text-white whitespace-nowrap border-0"
            style={{ backgroundColor: "#B9A7DD" }}
            data-ocid="home.chat.primary_button"
          >
            Chat Now
          </Button>
        </Link>
      </motion.section>

      {/* Emergency */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="rounded-2xl p-6 flex items-center justify-between gap-4 border"
        style={{ backgroundColor: "#fff7f5", borderColor: "#F1C1AE" }}
        data-ocid="home.emergency.section"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#F1C1AE" }}
          >
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm" style={{ color: "#2E2A3A" }}>
              In crisis or need immediate help?
            </p>
            <p className="text-xs" style={{ color: "#6E6A7A" }}>
              Helplines and resources are available 24/7.
            </p>
          </div>
        </div>
        <Link to="/emergency">
          <Button
            type="button"
            size="sm"
            className="rounded-full whitespace-nowrap border-0 text-white"
            style={{ backgroundColor: "#F1C1AE" }}
            data-ocid="home.emergency.button"
          >
            Get Help
          </Button>
        </Link>
      </motion.section>
    </div>
  );
}
