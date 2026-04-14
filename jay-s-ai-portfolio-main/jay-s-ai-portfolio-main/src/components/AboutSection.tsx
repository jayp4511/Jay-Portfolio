import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code, Search, Target } from "lucide-react";

const cards = [
  {
    icon: Code,
    title: "What I Do",
    text: "I design and develop AI-based applications including chatbots, NLP systems, and automation tools. I focus on creating efficient, scalable, and user-friendly solutions using modern technologies in Machine Learning and Data Science.",
  },
  {
    icon: Search,
    title: "What I Am Looking For",
    text: "I am seeking opportunities to work on real-world AI/ML projects where I can apply my skills, gain industry experience, and contribute to innovative solutions.",
  },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          About <span className="gradient-text">Me</span>
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          I am an aspiring AI Developer with a strong foundation in Python, Machine Learning, and Natural Language Processing. I specialize in building intelligent systems such as chatbots and automation tools. Passionate about solving real-world problems using AI, I continuously explore new technologies to enhance my skills and create impactful solutions.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((c, i) => (
            <div
              key={i}
              className="gradient-border p-6 rounded-2xl bg-card shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <c.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">{c.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
