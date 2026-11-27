import { useEffect, useRef, useState } from 'react';

const EducationSection = () => {
  const [drawn, setDrawn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDrawn(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="py-24 bg-blush relative">
      <div ref={ref} className="section-fade max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground">Education</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-3" />
        </div>

        <div className="max-w-xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border overflow-hidden">
            <div
              className="w-full bg-gradient-to-b from-primary to-gold transition-all duration-[2s] ease-out"
              style={{ height: drawn ? '100%' : '0%' }}
            />
          </div>

          {/* B.Tech */}
          <div className="relative pl-16 pb-12">
            <div className="absolute left-[18px] top-8 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/30" />
            <div className="glass-card rounded-2xl p-8 space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-foreground">B.Tech in CSE (AI & ML)</h3>
              <p className="font-sans text-muted-foreground">Sridevi Women's Engineering College, Hyderabad</p>
              <p className="font-sans text-sm text-muted-foreground">2023–2027 • Percentage: 87%</p>
            </div>
          </div>

          {/* Intermediate */}
          <div className="relative pl-16 pb-12">
            <div className="absolute left-[18px] top-8 w-4 h-4 rounded-full bg-gold shadow-lg shadow-gold/30" />
            <div className="glass-card rounded-2xl p-8 space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-foreground">Intermediate MPC</h3>
              <p className="font-sans text-muted-foreground">Shree Akshaya Junior College, Sangareddy</p>
              <p className="font-sans text-sm text-muted-foreground">2020–2022 • Percentage: 87%</p>
            </div>
          </div>

          {/* SSC */}
          <div className="relative pl-16">
            <div className="absolute left-[18px] top-8 w-4 h-4 rounded-full bg-secondary shadow-lg shadow-secondary/30" />
            <div className="glass-card rounded-2xl p-8 space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-foreground">SSC</h3>
              <p className="font-sans text-muted-foreground">Karuna High School, Sangareddy</p>
              <p className="font-sans text-sm text-muted-foreground">2020 • CGPA: 10</p>
            </div>
          </div>

          {/* Floating icons */}
          <span className="absolute -right-4 top-[5%] text-2xl animate-gentle-sway" style={{ animationDelay: '0s' }}>🤖</span>
          <span className="absolute -left-4 top-[22%] text-2xl animate-gentle-sway" style={{ animationDelay: '0.8s' }}>🎓</span>
          <span className="absolute -left-6 top-[58%] text-2xl animate-gentle-sway" style={{ animationDelay: '1.6s' }}>📚</span>
          <span className="absolute -right-6 top-[45%] text-2xl animate-gentle-sway" style={{ animationDelay: '0.4s' }}>💡</span>
          <span className="absolute -right-3 top-[80%] text-2xl animate-gentle-sway" style={{ animationDelay: '1.2s' }}>✨</span>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
