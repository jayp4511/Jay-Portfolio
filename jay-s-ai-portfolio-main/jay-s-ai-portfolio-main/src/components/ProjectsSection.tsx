import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "NLP Text Summarizer",
    desc: "An AI-powered tool that condenses large text documents into concise summaries using NLP techniques and transformer models.",
    tags: ["Python", "NLP", "Transformers", "Flask"],
  },
  {
    title: "AI Chatbots",
    desc: "Intelligent conversational agents built with deep learning for customer support and information retrieval.",
    tags: ["Python", "TensorFlow", "NLP", "API"],
  },
  {
    title: "JARVIS AI Assistant",
    desc: "A voice-activated personal AI assistant capable of performing tasks like web search, system control, and natural language understanding.",
    tags: ["Python", "Speech Recognition", "NLP", "Automation"],
  },
];

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="section-padding bg-surface">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          My <span className="gradient-text">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="gradient-border rounded-2xl bg-card p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <h3 className="text-lg font-bold text-card-foreground mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium">{t}</span>
                ))}
              </div>
              <a href="#" className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium">
                <ExternalLink size={14} /> View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
