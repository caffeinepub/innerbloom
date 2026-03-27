import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Flower2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const RESPONSES: { keywords: string[]; responses: string[] }[] = [
  {
    keywords: ["sad", "unhappy", "cry", "crying", "tears"],
    responses: [
      "I'm really sorry you're feeling this way. It's okay to feel sad -- your feelings are valid. Would you like to talk more about what's been happening?",
      "Sadness is a natural part of being human. I'm here with you. Take a gentle breath, and share as much or as little as you'd like.",
    ],
  },
  {
    keywords: ["anxious", "anxiety", "nervous", "worry", "worried", "panic"],
    responses: [
      "Anxiety can feel so overwhelming. Let's slow down together. Try breathing in for 4 counts, holding for 4, then out for 6. You're safe right now.",
      "I hear you -- anxiety is exhausting. Remember: this feeling is temporary. What's the main thing on your mind right now?",
    ],
  },
  {
    keywords: ["stressed", "stress", "overwhelmed", "too much"],
    responses: [
      "Feeling overwhelmed is hard. Let's break things down -- what feels most urgent to you right now? Sometimes naming it out loud helps.",
      "You're carrying a lot. That takes real strength. Is there one small thing you could let go of today, just for a moment?",
    ],
  },
  {
    keywords: ["happy", "great", "good", "wonderful", "amazing", "excited"],
    responses: [
      "That's wonderful to hear! Moments of joy are worth celebrating. What's been making you feel this way?",
      "I love hearing that! Hold onto this feeling -- you deserve happiness. What's bringing you joy today?",
    ],
  },
  {
    keywords: ["lonely", "alone", "isolated", "no one", "nobody"],
    responses: [
      "Loneliness can be really painful. I want you to know -- you're not alone in this moment. I'm here, and I'm listening.",
      "Feeling disconnected from others is one of the hardest feelings. Is there someone in your life you'd feel comfortable reaching out to, even with a small message?",
    ],
  },
  {
    keywords: ["tired", "exhausted", "sleep", "rest", "burnout"],
    responses: [
      "Rest is not laziness -- it's healing. Your mind and body are asking for care. Have you been able to sleep well recently?",
      "Exhaustion is your body's way of asking for gentleness. Is there something you can simplify today to give yourself a little more space?",
    ],
  },
  {
    keywords: ["angry", "anger", "frustrated", "mad", "rage"],
    responses: [
      "It's okay to feel angry -- anger often points to something important. What do you feel is at the root of this frustration?",
      "Strong emotions like anger deserve acknowledgement, not suppression. Take a moment to breathe. I'm here when you're ready to talk.",
    ],
  },
  {
    keywords: ["help", "talk", "need", "support"],
    responses: [
      "I'm so glad you reached out. I'm here for you. Tell me what's on your heart -- there's no rush.",
      "Asking for support takes courage. You're in a safe space. What would you like to talk about today?",
    ],
  },
];

const DEFAULT_RESPONSES = [
  "Thank you for sharing that with me. Can you tell me a little more about how you've been feeling lately?",
  "I'm here and listening. Your feelings matter. What's been weighing on your mind?",
  "It sounds like you're going through something meaningful. I'd love to understand better -- would you like to share more?",
  "Every feeling you have is valid. Take your time -- I'm here whenever you're ready to continue.",
  "You're not alone in this. Sometimes just putting words to our feelings can help. What's coming up for you right now?",
];

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  for (const group of RESPONSES) {
    if (group.keywords.some((k) => lower.includes(k))) {
      return group.responses[
        Math.floor(Math.random() * group.responses.length)
      ];
    }
  }
  return DEFAULT_RESPONSES[
    Math.floor(Math.random() * DEFAULT_RESPONSES.length)
  ];
}

const SUGGESTED_PROMPTS = [
  "I'm feeling overwhelmed lately",
  "I need someone to talk to",
  "I'm anxious about the future",
  "I'm having trouble sleeping",
  "I just need to vent",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    setTimeout(
      () => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  }

  async function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    scrollToBottom();
    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 500));
    const response = getAIResponse(text);
    setIsTyping(false);
    setMessages((prev) => [
      ...prev,
      { id: (Date.now() + 1).toString(), role: "assistant", text: response },
    ]);
    scrollToBottom();
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <div
      className="max-w-2xl mx-auto px-4 py-6 flex flex-col"
      style={{ height: "calc(100vh - 9rem)" }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#B9A7DD" }}
        >
          <Flower2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: "#2E2A3A" }}>
            Chat with Bloom
          </h1>
          <p className="text-xs" style={{ color: "#98B6A4" }}>
            Always here for you
          </p>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4"
        data-ocid="chat.panel"
      >
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-10"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "#ede5f5" }}
            >
              <Flower2 className="w-8 h-8" style={{ color: "#B9A7DD" }} />
            </div>
            <h2
              className="text-xl font-semibold mb-2"
              style={{ color: "#2E2A3A" }}
            >
              Hi, I'm Bloom
            </h2>
            <p className="text-sm mb-6" style={{ color: "#6E6A7A" }}>
              I'm here to listen, support, and help you find calm. What's on
              your mind?
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="px-4 py-2 rounded-full text-sm border transition-colors"
                  style={{
                    borderColor: "#B9A7DD",
                    color: "#B9A7DD",
                    backgroundColor: "#ede5f580",
                  }}
                  data-ocid="chat.button"
                >
                  {p}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0"
                  style={{ backgroundColor: "#B9A7DD" }}
                >
                  <Flower2 className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className="max-w-xs md:max-w-sm rounded-2xl px-4 py-3 text-sm leading-relaxed"
                style={
                  msg.role === "user"
                    ? {
                        backgroundColor: "#98B6A4",
                        color: "white",
                        borderBottomRightRadius: 4,
                      }
                    : {
                        backgroundColor: "white",
                        color: "#2E2A3A",
                        borderBottomLeftRadius: 4,
                        border: "1px solid #E9E6DF",
                      }
                }
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#B9A7DD" }}
            >
              <Flower2 className="w-4 h-4 text-white" />
            </div>
            <div
              className="rounded-2xl px-4 py-3 flex gap-1"
              style={{ backgroundColor: "white", border: "1px solid #E9E6DF" }}
              data-ocid="chat.loading_state"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full animate-bounce"
                  style={{
                    backgroundColor: "#B9A7DD",
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2 items-end" data-ocid="chat.section">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Share how you're feeling..."
          className="flex-1 resize-none rounded-2xl border text-sm"
          style={{ borderColor: "#E9E6DF", minHeight: 44, maxHeight: 120 }}
          rows={1}
          data-ocid="chat.textarea"
        />
        <Button
          type="button"
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
          className="rounded-full w-11 h-11 p-0 flex items-center justify-center flex-shrink-0 border-0 text-white"
          style={{ backgroundColor: "#98B6A4" }}
          data-ocid="chat.submit_button"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
