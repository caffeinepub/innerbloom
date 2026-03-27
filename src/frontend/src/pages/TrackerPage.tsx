import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useLogMood, useMoodEntries } from "../hooks/useQueries";

const moods = [
  { score: 1n, label: "Struggling", emoji: "😞", color: "#fce8e8" },
  { score: 2n, label: "Low", emoji: "😔", color: "#fde8ce" },
  { score: 3n, label: "Okay", emoji: "😐", color: "#fefce8" },
  { score: 4n, label: "Good", emoji: "🙂", color: "#e8f5ee" },
  { score: 5n, label: "Great", emoji: "😄", color: "#e8eefe" },
];

function MoodChart({
  entries,
}: { entries: { score: number; date: string }[] }) {
  if (entries.length < 2) {
    return (
      <div
        className="flex items-center justify-center h-32 text-sm"
        style={{ color: "#6E6A7A" }}
        data-ocid="tracker.empty_state"
      >
        Log at least 2 moods to see your trend chart.
      </div>
    );
  }

  const W = 600;
  const H = 160;
  const pad = { top: 16, bottom: 32, left: 24, right: 16 };
  const last14 = entries.slice(-14);
  const xStep = (W - pad.left - pad.right) / Math.max(last14.length - 1, 1);
  const yScale = (H - pad.top - pad.bottom) / 4;

  const points = last14.map((e, i) => ({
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
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      style={{ height: H }}
      aria-label="Mood trend chart"
    >
      <title>Mood trend over time</title>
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
              fontSize="10"
              fill="#6E6A7A"
            >
              {v}
            </text>
          </g>
        );
      })}
      <path d={areaD} fill="#B9A7DD" fillOpacity="0.12" />
      <path
        d={pathD}
        fill="none"
        stroke="#B9A7DD"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p) => (
        <circle
          key={`${p.x}-${p.y}`}
          cx={p.x}
          cy={p.y}
          r={4}
          fill="#B9A7DD"
          stroke="white"
          strokeWidth="2"
        />
      ))}
      {points.map((p, i) =>
        i % 2 === 0 ? (
          <text
            key={`label-${p.date}`}
            x={p.x}
            y={H - 4}
            textAnchor="middle"
            fontSize="9"
            fill="#6E6A7A"
          >
            {p.date}
          </text>
        ) : null,
      )}
    </svg>
  );
}

export default function TrackerPage() {
  const { identity } = useInternetIdentity();
  const { data: entries = [], isLoading } = useMoodEntries();
  const logMood = useLogMood();
  const [selected, setSelected] = useState<(typeof moods)[0] | null>(null);
  const [note, setNote] = useState("");

  const chartData = [...entries]
    .sort((a, b) => Number(a.timestamp - b.timestamp))
    .map((e) => ({
      score: Number(e.score),
      date: new Date(Number(e.timestamp) / 1_000_000).toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric" },
      ),
    }));

  async function handleSubmit() {
    if (!selected) return;
    if (!identity) {
      toast.info("Please sign in to log your mood.");
      return;
    }
    try {
      await logMood.mutateAsync({
        score: selected.score,
        moodLabel: selected.label,
        note: note || null,
      });
      toast.success(`Mood logged: ${selected.emoji} ${selected.label}`);
      setSelected(null);
      setNote("");
    } catch {
      toast.error("Couldn't save mood. Please try again.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
          Mood Tracker
        </h1>
        <p className="text-sm mb-8" style={{ color: "#6E6A7A" }}>
          Check in with yourself daily. Your patterns matter.
        </p>

        <div
          className="bg-white rounded-2xl border p-6 shadow-card mb-8"
          style={{ borderColor: "#E9E6DF" }}
          data-ocid="tracker.section"
        >
          <h2 className="text-lg font-bold mb-4" style={{ color: "#2E2A3A" }}>
            How are you feeling right now?
          </h2>
          <div className="flex gap-3 flex-wrap mb-5">
            {moods.map((mood, i) => (
              <button
                type="button"
                key={mood.label}
                onClick={() => setSelected(mood)}
                className="flex flex-col items-center gap-1 p-4 rounded-2xl border-2 transition-all"
                style={{
                  backgroundColor: mood.color,
                  borderColor:
                    selected?.label === mood.label ? "#B9A7DD" : "transparent",
                  transform:
                    selected?.label === mood.label ? "scale(1.08)" : "scale(1)",
                }}
                data-ocid={`tracker.button.${i + 1}`}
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

          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note (optional) — what's on your mind?"
            className="mb-4 rounded-xl text-sm resize-none"
            style={{ borderColor: "#E9E6DF" }}
            rows={2}
            data-ocid="tracker.textarea"
          />

          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!selected || logMood.isPending}
            className="rounded-full px-8 text-white border-0"
            style={{ backgroundColor: selected ? "#98B6A4" : "#ccc" }}
            data-ocid="tracker.submit_button"
          >
            {logMood.isPending ? "Saving..." : "Log Mood"}
          </Button>
        </div>

        <div
          className="bg-white rounded-2xl border p-6 shadow-card"
          style={{ borderColor: "#E9E6DF" }}
          data-ocid="tracker.chart.panel"
        >
          <h2 className="text-lg font-bold mb-1" style={{ color: "#2E2A3A" }}>
            Your Mood Trend
          </h2>
          <p className="text-xs mb-4" style={{ color: "#6E6A7A" }}>
            Last 14 check-ins
          </p>
          {isLoading ? (
            <div
              className="h-32 flex items-center justify-center text-sm"
              style={{ color: "#6E6A7A" }}
              data-ocid="tracker.loading_state"
            >
              Loading your data...
            </div>
          ) : (
            <MoodChart entries={chartData} />
          )}
          {entries.length > 0 && (
            <div
              className="mt-4 pt-4 border-t"
              style={{ borderColor: "#E9E6DF" }}
            >
              <p className="text-xs" style={{ color: "#6E6A7A" }}>
                {entries.length} total check-ins recorded
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
