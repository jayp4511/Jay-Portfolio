import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, Trophy, Gamepad2, Code, Cpu } from "lucide-react";

const achievements = [
  { icon: Award, title: "AI & ML Certification", desc: "Completed professional certification in Artificial Intelligence and Machine Learning." },
  { icon: Trophy, title: "Hackathon Runner-Up", desc: "Secured runner-up position in a national-level hackathon with an AI-based solution." },
];

const interests = [
  { icon: Cpu, title: "AI Development", desc: "Exploring cutting-edge AI technologies" },
  { icon: Code, title: "Coding", desc: "Building tools and solving problems" },
  { icon: Gamepad2, title: "Cricket", desc: "Passionate about the sport" },
];

export default function AchievementsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="achievements" className="section-padding">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Achievements & <span className="gradient-text">Interests</span>
        </h2>

        <h3 className="text-xl font-semibold mb-6 text-foreground">🏆 Achievements</h3>
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {achievements.map((a, i) => (
            <div key={i} className="gradient-border rounded-2xl bg-card p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <a.icon className="text-primary" size={24} />
              </div>
              <h4 className="font-semibold text-card-foreground mb-1">{a.title}</h4>
              <p className="text-muted-foreground text-sm">{a.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-semibold mb-6 text-foreground">🎯 Interests</h3>
        <div className="grid sm:grid-cols-3 gap-6">
          {interests.map((item, i) => (
            <div key={i} className="gradient-border rounded-2xl bg-card p-6 shadow-sm hover:shadow-lg transition-shadow text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <item.icon className="text-primary" size={24} />
              </div>
              <h4 className="font-semibold text-card-foreground mb-1">{item.title}</h4>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
