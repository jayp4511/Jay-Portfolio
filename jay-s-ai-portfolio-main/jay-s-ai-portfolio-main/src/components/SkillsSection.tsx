import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Brain,
  Code,
  Cpu,
  Database,
  MessageSquare,
  Lightbulb,
  BarChart3,
  Users,
  RefreshCcw,
  Handshake,
} from "lucide-react";

const techSkills = [
  { icon: Code, name: "Python", desc: "Core programming language for AI/ML development" },
  { icon: Brain, name: "Machine Learning", desc: "Supervised & unsupervised learning algorithms" },
  { icon: Cpu, name: "Deep Learning", desc: "Neural networks, CNNs, RNNs, Transformers" },
  { icon: MessageSquare, name: "NLP", desc: "Text processing, sentiment analysis, chatbots" },
  { icon: Database, name: "Data Science", desc: "Data analysis, visualization, and insights" },
];

const softSkills = [
  { icon: Lightbulb, name: "Problem Solving", desc: "Breaking complex problems into solutions" },
  { icon: BarChart3, name: "Analytical Thinking", desc: "Data-driven decision making" },
  { icon: MessageSquare, name: "Communication", desc: "Clear technical & non-technical communication" },
  { icon: RefreshCcw, name: "Adaptability", desc: "Quick learner, open to new technologies" },
  { icon: Handshake, name: "Team Collaboration", desc: "Effective in cross-functional teams" },
];

function SkillCard({ icon: Icon, name, desc, delay }: { icon: typeof Code; name: string; desc: string; delay: number }) {
  return (
    <div
      className="gradient-border p-5 rounded-2xl bg-card shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
        <Icon className="text-primary" size={22} />
      </div>
      <h4 className="font-semibold text-card-foreground mb-1">{name}</h4>
      <p className="text-muted-foreground text-sm">{desc}</p>
    </div>
  );
}

export default function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="section-padding">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          My <span className="gradient-text">Skills</span>
        </h2>

        <h3 className="text-xl font-semibold mb-6 text-foreground">🧠 Technical Skills</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {techSkills.map((s, i) => <SkillCard key={s.name} {...s} delay={i * 100} />)}
        </div>

        <h3 className="text-xl font-semibold mb-6 text-foreground">💡 Soft Skills</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {softSkills.map((s, i) => <SkillCard key={s.name} {...s} delay={i * 100} />)}
        </div>
      </div>
    </section>
  );
}
