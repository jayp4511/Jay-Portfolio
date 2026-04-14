import { Github, Linkedin, Mail, Twitter, Download, MessageCircle } from "lucide-react";
import profileImg from "@/assets/profile.png";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center section-padding pt-28">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-slide-in-left">
          <p className="text-primary font-semibold mb-2">Hello, I'm</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="gradient-text">Jay Goswami</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground font-medium mb-6">
            AI Developer &amp; ML Enthusiast
          </p>
          <p className="text-muted-foreground max-w-lg mb-8">
            Building intelligent systems with Python, Machine Learning, and NLP. Turning ideas into impactful AI solutions.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageCircle size={18} /> Contact Me
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-border text-foreground font-semibold hover:bg-secondary transition-colors"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>

          <div className="flex gap-4">
            {[
              { icon: Github, href: "#", label: "GitHub" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Twitter, href: "#", label: "Twitter" },
              { icon: Mail, href: "mailto:xyz@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center animate-slide-in-right">
          <div className="relative">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl animate-float">
              <img src={profileImg} alt="Jay Goswami" width={512} height={512} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -inset-4 rounded-full border-2 border-dashed border-primary/20 animate-[spin_20s_linear_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
}
