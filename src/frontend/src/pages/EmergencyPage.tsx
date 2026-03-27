import { Button } from "@/components/ui/button";
import { ExternalLink, Heart, MessageSquare, Phone } from "lucide-react";
import { motion } from "motion/react";

const helplines = [
  {
    name: "iCall",
    description:
      "Psychosocial helpline by TISS. Free, confidential counselling.",
    contact: "9152987821",
    web: "https://icallhelpline.org",
    type: "call",
    color: "#e8f5ee",
    tag: "India",
  },
  {
    name: "Vandrevala Foundation",
    description: "24/7 free mental health support in India.",
    contact: "1860-2662-345",
    web: "https://www.vandrevalafoundation.com",
    type: "call",
    color: "#ede5f5",
    tag: "India",
  },
  {
    name: "NIMHANS Helpline",
    description:
      "National Institute of Mental Health and Neurosciences helpline.",
    contact: "080-46110007",
    web: "https://nimhans.ac.in",
    type: "call",
    color: "#fceee8",
    tag: "India",
  },
  {
    name: "988 Suicide & Crisis Lifeline",
    description:
      "Free, confidential crisis support in the US. Call or text 988.",
    contact: "988",
    web: "https://988lifeline.org",
    type: "call",
    color: "#fefce8",
    tag: "USA",
  },
  {
    name: "Crisis Text Line",
    description:
      "Text HOME to 741741 to reach a trained crisis counselor anytime.",
    contact: "741741",
    web: "https://crisistextline.org",
    type: "sms",
    color: "#e8eefe",
    tag: "USA",
  },
];

export default function EmergencyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className="rounded-2xl p-8 text-center mb-8"
          style={{
            background: "linear-gradient(135deg, #B9A7DD33 0%, #98B6A433 100%)",
            border: "1px solid #B9A7DD44",
          }}
          data-ocid="emergency.section"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "#B9A7DD" }}
          >
            <Heart className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-3" style={{ color: "#2E2A3A" }}>
            You are not alone.
          </h1>
          <p
            className="text-base max-w-md mx-auto"
            style={{ color: "#6E6A7A" }}
          >
            Help is available 24/7. Whatever you're going through, you deserve
            support. Please reach out — trained professionals are ready to
            listen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <a
            href="tel:988"
            className="no-underline"
            data-ocid="emergency.call.button"
          >
            <Button
              type="button"
              className="w-full h-20 text-lg font-semibold rounded-2xl text-white border-0 flex items-center justify-center gap-3"
              style={{ backgroundColor: "#98B6A4" }}
            >
              <Phone className="w-6 h-6" />
              Call Helpline (988)
            </Button>
          </a>
          <a
            href="sms:741741"
            className="no-underline"
            data-ocid="emergency.sms.button"
          >
            <Button
              type="button"
              className="w-full h-20 text-lg font-semibold rounded-2xl text-white border-0 flex items-center justify-center gap-3"
              style={{ backgroundColor: "#B9A7DD" }}
            >
              <MessageSquare className="w-6 h-6" />
              Text Support (741741)
            </Button>
          </a>
        </div>

        <div
          className="bg-white rounded-2xl border p-6 mb-8 shadow-card"
          style={{ borderColor: "#E9E6DF" }}
        >
          <h2 className="text-lg font-bold mb-3" style={{ color: "#2E2A3A" }}>
            What to expect when you reach out
          </h2>
          <div className="space-y-3">
            {[
              {
                icon: "🤝",
                text: "A caring, trained person will listen without judgment.",
              },
              {
                icon: "🔒",
                text: "Your conversation is completely confidential.",
              },
              {
                icon: "💛",
                text: "You don't need to be in immediate danger to reach out. Struggling is enough.",
              },
              {
                icon: "🌱",
                text: "Small steps matter. Asking for help is one of them.",
              },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <p className="text-sm" style={{ color: "#6E6A7A" }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4" style={{ color: "#2E2A3A" }}>
          Helplines &amp; Resources
        </h2>
        <div className="space-y-4" data-ocid="emergency.list">
          {helplines.map((h, i) => (
            <motion.div
              key={h.name}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border p-5 flex items-center justify-between gap-4"
              style={{ backgroundColor: h.color, borderColor: "#E9E6DF00" }}
              data-ocid={`emergency.item.${i + 1}`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="font-bold text-sm"
                    style={{ color: "#2E2A3A" }}
                  >
                    {h.name}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "#ffffff80", color: "#6E6A7A" }}
                  >
                    {h.tag}
                  </span>
                </div>
                <p className="text-xs mb-2" style={{ color: "#6E6A7A" }}>
                  {h.description}
                </p>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#2E2A3A" }}
                >
                  {h.type === "sms" ? "Text: " : "Call: "}
                  {h.contact}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={
                    h.type === "sms" ? `sms:${h.contact}` : `tel:${h.contact}`
                  }
                  data-ocid="emergency.call.button"
                >
                  <Button
                    type="button"
                    size="sm"
                    className="rounded-full text-white border-0 whitespace-nowrap"
                    style={{ backgroundColor: "#98B6A4" }}
                  >
                    {h.type === "sms" ? (
                      <MessageSquare className="w-3 h-3" />
                    ) : (
                      <Phone className="w-3 h-3" />
                    )}
                    &nbsp;{h.type === "sms" ? "Text" : "Call"}
                  </Button>
                </a>
                <a
                  href={h.web}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="emergency.link"
                >
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="rounded-full w-full"
                    style={{
                      borderColor: "#E9E6DF",
                      color: "#6E6A7A",
                      fontSize: 11,
                    }}
                  >
                    <ExternalLink className="w-3 h-3 mr-1" /> Website
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs mt-8" style={{ color: "#6E6A7A" }}>
          If you are in immediate danger, please call your local emergency
          services (911 in US, 112 in EU/India).
        </p>
      </motion.div>
    </div>
  );
}
