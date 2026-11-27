import { Trophy, Award, BookOpen, Users, Sparkles, CheckCircle2 } from 'lucide-react';

const achievements = [
  {
    title: "International Conference, AI-RISE 2026",
    badge: "3rd Prize Winner",
    desc: "Won third prize for the oral presentation of the Smart City paper.",
    icon: "🏆",
  },
  {
    title: "Rampage Hackathon",
    badge: "Finalist • 5th Place",
    desc: "Secured 5th place by building RetailSight AI in a competitive 24-hour sprint.",
    icon: "⚡",
  },
  {
    title: "Amazon ML Challenge",
    badge: "Top 3% Globally",
    desc: "Ranked in the Top 3% globally for developing an accurate product price prediction model.",
    icon: "🎯",
  },
];

const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { name: "Infosys Springboard", issuer: "Python, SQL, DBMS, Machine Learning" },
];

const workshops = [
  { title: "Generative AI", institution: "IIT Hyderabad" },
  { title: "Data to Intelligence: ML & DL in Action", institution: "SWEC" },
];

const responsibilities = [
  {
    role: "Team Lead",
    desc: "Led a 3-member team, demonstrating leadership, teamwork, communication, and project ownership.",
    icon: "👥",
  },
  {
    role: "Google Gemini Student Ambassador, 2026",
    desc: "Organized interactive AI workshops and hands-on sessions for 50+ students.",
    icon: "✨",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 bg-blush relative">
      <div className="section-fade max-w-7xl mx-auto px-6 space-y-20">
        
        {/* 1. Achievements */}
        <div>
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground">Honors & Achievements</h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-3" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="glass-card-blush rounded-3xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/15 transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{item.icon}</span>
                    <span className="px-3.5 py-1 rounded-full text-xs font-sans font-semibold bg-gold/20 text-foreground border border-gold/40">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground pt-2">{item.title}</h3>
                  <p className="font-sans text-base text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Certifications & Workshops */}
        <div>
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground">Certifications & Workshops</h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-3" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Certifications Card */}
            <div className="glass-card rounded-3xl p-8 md:p-10 space-y-6 border border-border/60 hover:border-gold/40 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-3.5 border-b border-border/50 pb-5">
                <span className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Award className="w-7 h-7" />
                </span>
                <h3 className="font-serif text-3xl font-semibold text-foreground">Certifications</h3>
              </div>

              <div className="space-y-5">
                {certifications.map((cert) => (
                  <div key={cert.name} className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-foreground">{cert.name}</h4>
                      <p className="font-sans text-sm text-primary font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshops Card */}
            <div className="glass-card rounded-3xl p-8 md:p-10 space-y-6 border border-border/60 hover:border-gold/40 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-3.5 border-b border-border/50 pb-5">
                <span className="p-3 rounded-2xl bg-gold/10 text-gold">
                  <BookOpen className="w-7 h-7" />
                </span>
                <h3 className="font-serif text-3xl font-semibold text-foreground">Workshops</h3>
              </div>

              <div className="space-y-5">
                {workshops.map((w) => (
                  <div key={w.title} className="flex items-start gap-3.5">
                    <Sparkles className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-foreground">{w.title}</h4>
                      <p className="font-sans text-sm text-primary font-medium">{w.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Positions of Responsibility */}
        <div>
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground">Positions of Responsibility</h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-3" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {responsibilities.map((pos) => (
              <div
                key={pos.role}
                className="glass-card rounded-3xl p-8 md:p-10 space-y-4 border border-border/60 hover:border-gold/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-4xl">{pos.icon}</span>
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">{pos.role}</h3>
                </div>
                <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed pl-12">
                  {pos.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AchievementsSection;