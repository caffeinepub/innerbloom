import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Timer, Wind } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useLogActivity } from "../hooks/useQueries";

// ---- Breathing Exercise ----
type BreathPhase = "inhale" | "hold" | "exhale" | "rest";
const BREATH_SEQUENCE: {
  phase: BreathPhase;
  duration: number;
  label: string;
}[] = [
  { phase: "inhale", duration: 4, label: "Inhale" },
  { phase: "hold", duration: 7, label: "Hold" },
  { phase: "exhale", duration: 8, label: "Exhale" },
  { phase: "rest", duration: 1, label: "Rest" },
];

function BreathingExercise() {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [countdown, setCountdown] = useState(BREATH_SEQUENCE[0].duration);
  const [elapsed, setElapsed] = useState(0);
  const logActivity = useLogActivity();
  const startTime = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setPhaseIdx((pi) => {
            const next = (pi + 1) % BREATH_SEQUENCE.length;
            setCountdown(BREATH_SEQUENCE[next].duration);
            return next;
          });
          return BREATH_SEQUENCE[(phaseIdx + 1) % BREATH_SEQUENCE.length]
            .duration;
        }
        return prev - 1;
      });
      setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(tick);
  }, [running, phaseIdx]);

  async function stop() {
    setRunning(false);
    const dur = elapsed;
    if (dur > 5) {
      await logActivity.mutateAsync({
        name: "Breathing Exercise",
        durationSeconds: BigInt(dur),
      });
      toast.success("Breathing session logged!");
    }
    setElapsed(0);
    setPhaseIdx(0);
    setCountdown(BREATH_SEQUENCE[0].duration);
  }

  const phase = BREATH_SEQUENCE[phaseIdx];
  const progress = running ? 1 - countdown / phase.duration : 0;
  const scale =
    phase.phase === "inhale"
      ? 1 + progress * 0.5
      : phase.phase === "exhale"
        ? 1.5 - progress * 0.5
        : phase.phase === "hold"
          ? 1.5
          : 1;

  return (
    <div
      className="bg-white rounded-2xl border p-6 shadow-card text-center"
      style={{ borderColor: "#E9E6DF" }}
      data-ocid="breathing.panel"
    >
      <div
        className="w-10 h-10 rounded-2xl flex items-center justify-center mx-auto mb-3"
        style={{ backgroundColor: "#e8f5ee" }}
      >
        <Wind className="w-5 h-5" style={{ color: "#98B6A4" }} />
      </div>
      <h2 className="text-xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
        4-7-8 Breathing
      </h2>
      <p className="text-xs mb-6" style={{ color: "#6E6A7A" }}>
        Inhale 4s &middot; Hold 7s &middot; Exhale 8s &mdash; a calming breath
        pattern
      </p>

      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full transition-transform duration-1000"
            style={{
              backgroundColor: "#B9A7DD22",
              transform: `scale(${scale})`,
              border: "2px solid #B9A7DD55",
            }}
          />
          <div className="relative z-10 text-center">
            <p className="text-2xl font-bold" style={{ color: "#B9A7DD" }}>
              {running ? countdown : "✨"}
            </p>
            <p className="text-xs font-medium" style={{ color: "#6E6A7A" }}>
              {running ? phase.label : "Ready"}
            </p>
          </div>
        </div>
      </div>

      <Button
        type="button"
        onClick={() => {
          if (running) {
            stop();
          } else {
            startTime.current = Date.now();
            setRunning(true);
          }
        }}
        className="rounded-full px-8 text-white border-0"
        style={{ backgroundColor: running ? "#F1C1AE" : "#98B6A4" }}
        data-ocid="breathing.button"
      >
        {running ? "Stop" : "Start Breathing"}
      </Button>
      {elapsed > 0 && !running && (
        <p className="text-xs mt-2" style={{ color: "#6E6A7A" }}>
          Session: {elapsed}s
        </p>
      )}
    </div>
  );
}

// ---- Meditation Timer ----
const PRESETS = [5, 10, 15, 20];

function MeditationTimer() {
  const [selectedMin, setSelectedMin] = useState(5);
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(5 * 60);
  const logActivity = useLogActivity();

  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) {
      setRunning(false);
      logActivity.mutateAsync({
        name: "Meditation",
        durationSeconds: BigInt(selectedMin * 60),
      });
      toast.success("Meditation complete! Well done.");
      return;
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [running, remaining, selectedMin, logActivity]);

  function start() {
    setRemaining(selectedMin * 60);
    setRunning(true);
  }
  function stop() {
    setRunning(false);
    setRemaining(selectedMin * 60);
  }

  const mins = Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0");
  const secs = (remaining % 60).toString().padStart(2, "0");
  const progress = 1 - remaining / (selectedMin * 60);
  const circumference = 2 * Math.PI * 52;

  return (
    <div
      className="bg-white rounded-2xl border p-6 shadow-card text-center"
      style={{ borderColor: "#E9E6DF" }}
      data-ocid="meditation.panel"
    >
      <div
        className="w-10 h-10 rounded-2xl flex items-center justify-center mx-auto mb-3"
        style={{ backgroundColor: "#ede5f5" }}
      >
        <Timer className="w-5 h-5" style={{ color: "#B9A7DD" }} />
      </div>
      <h2 className="text-xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
        Meditation Timer
      </h2>
      <p className="text-xs mb-4" style={{ color: "#6E6A7A" }}>
        Find stillness. Let your mind rest.
      </p>

      {!running && (
        <div className="flex gap-2 justify-center mb-4">
          {PRESETS.map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => setSelectedMin(m)}
              className="px-3 py-1 rounded-full text-sm border transition-colors"
              style={{
                backgroundColor: selectedMin === m ? "#B9A7DD" : "transparent",
                color: selectedMin === m ? "white" : "#6E6A7A",
                borderColor: "#B9A7DD55",
              }}
              data-ocid="meditation.button"
            >
              {m}m
            </button>
          ))}
        </div>
      )}

      <div className="flex justify-center mb-4">
        <div className="relative w-36 h-36">
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full -rotate-90"
            aria-label="Meditation timer"
          >
            <title>Meditation timer progress</title>
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#E9E6DF"
              strokeWidth="6"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#B9A7DD"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-bold" style={{ color: "#2E2A3A" }}>
              {mins}:{secs}
            </p>
            <p className="text-xs" style={{ color: "#6E6A7A" }}>
              {running ? "breathing..." : "ready"}
            </p>
          </div>
        </div>
      </div>

      <Button
        type="button"
        onClick={running ? stop : start}
        className="rounded-full px-8 text-white border-0"
        style={{ backgroundColor: running ? "#F1C1AE" : "#B9A7DD" }}
        data-ocid="meditation.submit_button"
      >
        {running ? "Stop" : `Start ${selectedMin} min`}
      </Button>
    </div>
  );
}

// ---- Stress Relief Cards ----
const STRESS_CARDS = [
  {
    name: "Body Scan",
    emoji: "🧘",
    color: "#e8f5ee",
    tagColor: "#98B6A4",
    description: "A gentle scan from head to toe",
    instructions: [
      "Find a comfortable position, lying down or seated.",
      "Close your eyes and take three slow, deep breaths.",
      "Starting from the top of your head, gently notice any sensations — tension, warmth, tingling.",
      "Slowly move your awareness down: forehead, jaw, neck, shoulders, arms, chest, belly, hips, legs, feet.",
      "At each area, simply observe without trying to change anything. Breathe into any tension you notice.",
      "When you reach your feet, take a deep breath and slowly open your eyes.",
    ],
  },
  {
    name: "Progressive Muscle Relaxation",
    emoji: "💪",
    color: "#ede5f5",
    tagColor: "#B9A7DD",
    description: "Tense and release muscle groups",
    instructions: [
      "Sit or lie comfortably. Take a few deep breaths.",
      "Start with your feet: tense the muscles tightly for 5 seconds. Notice the feeling.",
      "Release the tension suddenly and feel the relaxation wash in. Breathe out slowly.",
      "Move up: calves to thighs to stomach to hands to arms to shoulders to face.",
      "Tense each group for 5 seconds, then release for 15-20 seconds before moving on.",
      "End with your whole body relaxed. Notice the contrast between tension and release.",
    ],
  },
  {
    name: "Journaling Prompt",
    emoji: "📓",
    color: "#fceee8",
    tagColor: "#F1C1AE",
    description: "Express your thoughts freely",
    instructions: [
      "Find a quiet space. You'll need 5-10 minutes and something to write with.",
      "Today's prompt: What is one thing weighing on my mind right now, and what do I need most to feel supported?",
      "Write without stopping, editing, or judging. Let thoughts flow freely.",
      "After writing, reread what you wrote. Underline anything that surprises you.",
      "Close by writing one kind, compassionate sentence to yourself — as you would to a dear friend.",
    ],
  },
  {
    name: "Gratitude Practice",
    emoji: "🌸",
    color: "#fefce8",
    tagColor: "#c9b450",
    description: "Shift your focus to what's good",
    instructions: [
      "Take a slow, deep breath and settle into the present moment.",
      "Think of three things you are genuinely grateful for today — big or small.",
      "For each one, close your eyes and let yourself really feel the appreciation.",
      "Notice: a warm moment, a person who helps you, something in your body that works well.",
      "Gratitude doesn't erase hard feelings — it expands your awareness to include goodness too.",
      "End with a gentle smile, even a small one. You've just done something kind for your nervous system.",
    ],
  },
];

function StressReliefCards() {
  const [open, setOpen] = useState<(typeof STRESS_CARDS)[0] | null>(null);
  const logActivity = useLogActivity();

  async function handleComplete() {
    if (!open) return;
    await logActivity.mutateAsync({ name: open.name, durationSeconds: 0n });
    toast.success(`${open.name} completed! Great work.`);
    setOpen(null);
  }

  return (
    <>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        data-ocid="activities.list"
      >
        {STRESS_CARDS.map((card, i) => (
          <motion.button
            type="button"
            key={card.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setOpen(card)}
            className="text-left p-5 rounded-2xl border transition-shadow hover:shadow-card-hover"
            style={{ backgroundColor: card.color, borderColor: "#E9E6DF00" }}
            data-ocid={`activities.item.${i + 1}`}
          >
            <span className="text-3xl mb-3 block">{card.emoji}</span>
            <h3 className="font-bold mb-1" style={{ color: "#2E2A3A" }}>
              {card.name}
            </h3>
            <p className="text-xs" style={{ color: "#6E6A7A" }}>
              {card.description}
            </p>
            <span
              className="inline-block mt-3 text-xs px-3 py-1 rounded-full font-medium"
              style={{
                backgroundColor: `${card.tagColor}22`,
                color: card.tagColor,
              }}
            >
              Start activity
            </span>
          </motion.button>
        ))}
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent
          className="max-w-md rounded-2xl"
          data-ocid="activities.dialog"
        >
          <DialogHeader>
            <DialogTitle
              className="flex items-center gap-2 text-xl"
              style={{ color: "#2E2A3A" }}
            >
              <span>{open?.emoji}</span> {open?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {open?.instructions.map((step, i) => (
              <div key={step.slice(0, 20)} className="flex gap-3">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: "#B9A7DD" }}
                >
                  {i + 1}
                </span>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#6E6A7A" }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              onClick={handleComplete}
              className="flex-1 rounded-full text-white border-0"
              style={{ backgroundColor: "#98B6A4" }}
              data-ocid="activities.confirm_button"
            >
              Mark Complete
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(null)}
              className="rounded-full"
              style={{ borderColor: "#E9E6DF", color: "#6E6A7A" }}
              data-ocid="activities.cancel_button"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function ActivitiesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
          Self-Care Activities
        </h1>
        <p className="text-sm mb-8" style={{ color: "#6E6A7A" }}>
          Take a moment just for you. These gentle practices can help calm your
          mind and body.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <BreathingExercise />
          <MeditationTimer />
        </div>

        <div className="mb-2">
          <h2 className="text-xl font-bold mb-1" style={{ color: "#2E2A3A" }}>
            Stress Relief Practices
          </h2>
          <p className="text-sm mb-5" style={{ color: "#6E6A7A" }}>
            Choose an activity, follow the guide, and mark it complete.
          </p>
          <StressReliefCards />
        </div>
      </motion.div>
    </div>
  );
}
