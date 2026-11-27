import { Briefcase, Calendar, CheckCircle2, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-cream relative">
      <div className="section-fade max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground">Experience</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-3" />
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* 1. Open to Opportunities Card (First) */}
          <div className="glass-card rounded-3xl p-10 md:p-14 text-center space-y-6 border border-border/60">
            <span className="text-6xl block animate-bounce-soft">🚀</span>
            <div className="space-y-3">
              <h3 className="font-serif text-4xl md:text-5xl font-semibold text-foreground">Open to Opportunities</h3>
              <p className="font-sans text-xl md:text-2xl text-primary font-medium">
                Fresher • Ex-Data Analytics Intern • Eager to learn and contribute
              </p>
            </div>
            <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm actively seeking internship and full-time opportunities in AI/ML, Data Science, Data Analytics, Software Development, and Web Development. Having gained hands-on experience as a Data Analytics Intern at ApexPlanet, I'm eager to apply my skills, take on new challenges, and contribute to impactful projects.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
              <Link
                to="/contact"
                className="btn-shimmer inline-flex items-center px-10 py-4 rounded-full border border-primary text-primary font-sans font-medium text-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Get In Touch →
              </Link>
              <a
                href="/sriya-portfolio/Sriya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center px-10 py-4 rounded-full border border-primary text-primary font-sans font-medium text-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                View Resume
              </a>
            </div>
          </div>

          {/* 2. Data Analytics Intern at ApexPlanet (Below) */}
          <div className="glass-card rounded-3xl p-10 md:p-14 space-y-8 border border-border/60 hover:border-gold/40 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/50 pb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <span className="p-3.5 rounded-2xl bg-primary/10 text-primary">
                    <Briefcase className="w-8 h-8" />
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                      Data Analytics Intern
                    </h3>
                    <p className="font-sans text-xl md:text-2xl text-primary font-medium">ApexPlanet</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:items-end gap-1.5">
                <div className="flex items-center gap-2 font-sans text-base text-muted-foreground bg-primary/5 px-5 py-2 rounded-full border border-primary/10">
                  <Calendar className="w-5 h-5 text-gold" />
                  <span>Internship</span>
                </div>
                <span className="font-sans text-sm md:text-base text-muted-foreground font-medium pr-1">
                  Apr–May 2026
                </span>
              </div>
            </div>

            {/* Bullets with numerical impact */}
            <div className="space-y-5 font-sans text-lg md:text-xl text-muted-foreground leading-relaxed">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <p>
                  Performed exploratory data analysis (EDA), data cleaning, and preprocessing on <strong className="text-foreground font-semibold">50,000+ data records</strong> using <strong className="text-foreground font-semibold">Python (Pandas, NumPy)</strong> and <strong className="text-foreground font-semibold">SQL</strong>, decreasing data anomalies by <strong className="text-foreground font-semibold">30%</strong>.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <p>
                  Engineered <strong className="text-foreground font-semibold">5+ interactive dashboards</strong> and automated visual reporting workflows using <strong className="text-foreground font-semibold">Power BI</strong> and <strong className="text-foreground font-semibold">Matplotlib/Seaborn</strong>, cutting turnaround time for weekly performance reviews by <strong className="text-foreground font-semibold">40%</strong>.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <p>
                  Uncovered critical user patterns and performance trends to present data-driven recommendations, elevating operational decision accuracy by <strong className="text-foreground font-semibold">25%</strong>.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="w-6 h-6 text-gold shrink-0 mt-1" />
                <p>
                  Automated recurring data ingestion and transformation pipelines, eliminating <strong className="text-foreground font-semibold">10+ hours</strong> of weekly manual spreadsheet manipulation.
                </p>
              </div>
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-3 pt-2">
              {['Python', 'SQL', 'Pandas', 'NumPy', 'Power BI', 'Matplotlib', 'EDA', 'Data Cleaning'].map(tech => (
                <span key={tech} className="px-5 py-2 rounded-full text-base font-sans font-medium bg-primary/10 text-primary border border-primary/20">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;