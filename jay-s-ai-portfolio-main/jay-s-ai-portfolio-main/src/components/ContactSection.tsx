import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Github, Linkedin, Mail, Phone, Send, Twitter } from "lucide-react";

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for reaching out! I'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Let's connect!</h3>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Whether you have a project idea, collaboration opportunity, or just want to say hi — feel free to reach out!
            </p>

            <div className="space-y-4 mb-8">
              <a href="mailto:xyz@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Mail size={18} /> xyz@gmail.com
              </a>
              <a href="tel:+91123456789" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Phone size={18} /> +91 123456789
              </a>
            </div>

            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com/jayp4511" },
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "https://x.com/jayg85990" },
                { icon: Mail, href: "mailto:jay85990@gmail.com" },
              ].map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} className="p-3 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
            />
            <textarea
              placeholder="Your Message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
