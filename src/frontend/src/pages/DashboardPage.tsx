import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  CheckCircle2,
  Flame,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useActivityLogs,
  useMoodEntries,
  useUserStats,
} from "../hooks/useQueries";

function MoodChart30({
  entries,
}: { entries: { score: number; date: string }[] }) {
  if (entries.length < 2) {
    return (
      <div
        className="h-32 flex items-center justify-center text-sm"
        style={{ color: "#6E6A7A" }}
        data-ocid="dashboard.empty_state"
      >
        Log at least 2 moods to see your chart.
      </div>
    );
  }

  const W = 600;
  const H = 140;
  const pad = { top: 12, bottom: 28, left: 24, right: 12 };
  const last30 = entries.slice(-30);
  const xStep = (W - pad.left - pad.right) / Math.max(last30.length - 1, 1);
  const yScale = (H - pad.top - pad.bottom) / 4;

  const points = last30.map((e, i) => ({
    x: pad.left + i * xStep,
    y: H - pad.bottom - (e.score - 1) * yScale,
    score: e.score,
    date: e.date,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaD = `${pathD} L ${points[points.length - 1].x} ${H - pad.bottom} L ${points[0].x} ${H - pad.bottom} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" aria-label="Mood chart">
      <title>30-day mood trend</title>
      {[1, 2, 3, 4, 5].map((v) => {
        const y = H - pad.bottom - (v - 1) * yScale;
        return (
          <g key={v}>
            <line
              x1={pad.left}
              y1={y}
              x2={W - pad.right}
              y2={y}
              stroke="#E9E6DF"
              strokeWidth="1"
            />
            <text
              x={pad.left - 4}
              y={y + 4}
              textAnchor="end"
              fontSize="9"
              fill="#6E6A7A"
            >
              {v}
            </text>
          </g>
        );
      })}
      <path d={areaD} fill="#98B6A4" fillOpacity="0.15" />
      <path
        d={pathD}
        fill="none"
        stroke="#98B6A4"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p) => (
        <circle
          key={`pt-${p.x}`}
          cx={p.x}
          cy={p.y}
          r={3}
          fill="#98B6A4"
          stroke="white"
          strokeWidth="2"
        />
      ))}
      {points.map((p, i) =>
        i % 5 === 0 ? (
          <text
            key={`lbl-${p.date}-${i}`}
            x={p.x}
            y={H - 4}
            textAnchor="middle"
            fontSize="8"
            fill="#6E6A7A"
          >
            {p.date}
          </text>
        ) : null,
      )}
    </svg>
  );
}

export default function DashboardPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: stats, isLoading: statsLoading } = useUserStats();
  const { data: moodEntries = [] } = useMoodEntries();
  const { data: activityLogs = [] } = useActivityLogs();

  const chartData = [...moodEntries]
    .sort((a, b) => Number(a.timestamp - b.timestamp))
    .map((e) => ({
      score: Number(e.score),
      date: new Date(Number(e.timestamp) / 1_000_000).toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric" },
      ),
    }));

  const weeklyAvg = (() => {
    const week = moodEntries.filter((e) => {
      const t = Number(e.timestamp) / 1_000_000;
      return Date.now() - t < 7 * 24 * 60 * 60 * 1000;
    });
    if (!week.length) return null;
    return (
      week.reduce((s, e) => s + Number(e.score), 0) / week.length
    ).toFixed(1);
  })();

  const recentActivities = [...activityLogs]
    .sort((a, b) => Number(b.timestamp - a.timestamp))
    .slice(0, 5);

  if (!identity) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: "#ede5f5" }}
        >
          <TrendingUp className="w-8 h-8" style={{ color: "#B9A7DD" }} />
        </div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: "#2E2A3A" }}>
          Your Progress Dashboard
        </h1>
        <p className="text-sm mb-6" style={{ color: "#6E6A7A" }}>
          Sign in to see your mood trends, streaks, and wellness journey.
        </p>
        <Button
          type="button"
          onClick={login}
          disabled={isLoggingIn}
          className="rounded-full px-8 text-white border-0"
          style={{ backgroundColor: "#98B6A4" }}
          data-ocid="dashboard.primary_button"
        >
          {isLoggingIn ? "Signing in..." : "Sign In to View"}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
          Your Progress
        </h1>
        <p className="text-sm mb-8" style={{ color: "#6E6A7A" }}>
          Every step you take matters. Here's your wellness journey at a glance.
        </p>

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          data-ocid="dashboard.section"
        >
          {[
            {
              label: "Current Streak",
              value: statsLoading ? "..." : `${stats?.currentStreakDays ?? 0}`,
              unit: "days",
              icon: Flame,
              color: "#F1C1AE",
              bg: "#fceee8",
            },
            {
              label: "Total Check-ins",
              value: statsLoading ? "..." : `${stats?.totalMoodEntries ?? 0}`,
              unit: "moods",
              icon: CheckCircle2,
              color: "#98B6A4",
              bg: "#e8f5ee",
            },
            {
              label: "Activities",
              value: statsLoading ? "..." : `${stats?.totalActivities ?? 0}`,
              unit: "completed",
              icon: Activity,
              color: "#B9A7DD",
              bg: "#ede5f5",
            },
            {
              label: "Weekly Average",
              value: weeklyAvg ?? "—",
              unit: "mood score",
              icon: TrendingUp,
              color: "#c9b450",
              bg: "#fefce8",
            },
          ].map(({ label, value, unit, icon: Icon, color, bg }, i) => (
            <div
              key={label}
              className="bg-white rounded-2xl border p-5 shadow-card"
              style={{ borderColor: "#E9E6DF" }}
              data-ocid={`dashboard.item.${i + 1}`}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ backgroundColor: bg }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <p className="text-2xl font-bold" style={{ color: "#2E2A3A" }}>
                {value}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#6E6A7A" }}>
                {unit}
              </p>
              <p
                className="text-xs font-medium mt-1"
                style={{ color: "#9a96a6" }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>

        <div
          className="bg-white rounded-2xl border p-6 shadow-card mb-6"
          style={{ borderColor: "#E9E6DF" }}
        >
          <h2 className="text-lg font-bold mb-1" style={{ color: "#2E2A3A" }}>
            Mood Trend (Last 30 Days)
          </h2>
          <p className="text-xs mb-4" style={{ color: "#6E6A7A" }}>
            {moodEntries.length} check-ins recorded
          </p>
          <MoodChart30 entries={chartData} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="bg-white rounded-2xl border p-6 shadow-card"
            style={{ borderColor: "#E9E6DF" }}
          >
            <h2 className="text-lg font-bold mb-4" style={{ color: "#2E2A3A" }}>
              Recent Activities
            </h2>
            {recentActivities.length === 0 ? (
              <div
                className="text-center py-6"
                data-ocid="dashboard.activities.empty_state"
              >
                <p className="text-sm" style={{ color: "#6E6A7A" }}>
                  No activities logged yet.
                </p>
                <Link to="/activities">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="mt-3 rounded-full"
                    style={{ borderColor: "#98B6A4", color: "#98B6A4" }}
                  >
                    Try an activity
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentActivities.map((a, i) => (
                  <div
                    key={`${a.name}-${String(a.timestamp)}`}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                    style={{ borderColor: "#E9E6DF" }}
                    data-ocid={`dashboard.item.${i + 1}`}
                  >
                    <div>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "#2E2A3A" }}
                      >
                        {a.name}
                      </p>
                      <p className="text-xs" style={{ color: "#6E6A7A" }}>
                        {new Date(
                          Number(a.timestamp) / 1_000_000,
                        ).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className="text-xs px-2 py-1 rounded-full"
                      style={{ backgroundColor: "#ede5f5", color: "#B9A7DD" }}
                    >
                      {Number(a.durationSeconds) > 0
                        ? `${Math.round(Number(a.durationSeconds) / 60)}m`
                        : "Done"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            className="rounded-2xl p-6 flex flex-col justify-center"
            style={{
              background: "linear-gradient(135deg, #ede5f5 0%, #e8f5ee 100%)",
            }}
          >
            <Sparkles className="w-8 h-8 mb-4" style={{ color: "#B9A7DD" }} />
            <h2 className="text-xl font-bold mb-2" style={{ color: "#2E2A3A" }}>
              You're doing great
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#6E6A7A" }}>
              Every check-in, every breath, every moment of self-care is a step
              toward a healthier you. Be proud of showing up — even on the hard
              days.
            </p>
            <Link to="/activities" className="mt-4">
              <Button
                type="button"
                size="sm"
                className="rounded-full text-white border-0"
                style={{ backgroundColor: "#98B6A4" }}
                data-ocid="dashboard.secondary_button"
              >
                Continue your journey
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
