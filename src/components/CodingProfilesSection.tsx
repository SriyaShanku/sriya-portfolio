const profiles = [
  {
    name: "LeetCode",
    username: "SriyaShanku645",
    tagline: "Sharpening DSA skills and problem solving",
    url: "https://leetcode.com/u/SriyaShanku645/",
    icon: "⚡",
  },
  {
    name: "HackerRank",
    username: "sriyashanku",
    tagline: "Solving coding challenges and algorithmic problems",
    url: "https://www.hackerrank.com/profile/sriyashanku",
    icon: "🎯",
  },
  {
    name: "GitHub",
    username: "SriyaShanku",
    tagline: "Building intelligent systems & open-source projects",
    url: "https://github.com/SriyaShanku",
    icon: "🐙",
  },
  {
    name: "GeeksForGeeks",
    username: "sriyascyvs",
    tagline: "Practicing algorithms and CS fundamentals",
    url: "https://www.geeksforgeeks.org/profile/sriyascyvs",
    icon: "🧠",
  },
];

const CodingProfilesSection = () => {
  return (
    <section id="profiles" className="py-24 bg-blush relative">
      <div className="section-fade max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground">Problem Solving</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto">
          {profiles.map(p => (
            <div key={p.name} className="glass-card-blush rounded-3xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/15 transition-all duration-300 text-center space-y-5 flex flex-col justify-between min-h-[340px]">
              <div className="space-y-4">
                <span className="text-6xl block">{p.icon}</span>
                <h3 className="font-serif text-3xl font-semibold text-foreground">{p.name}</h3>
                <p className="font-sans text-base text-muted-foreground">@{p.username}</p>
                <p className="font-sans text-base md:text-lg text-muted-foreground leading-snug">{p.tagline}</p>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center justify-center px-7 py-3 rounded-full bg-gold text-foreground font-sans font-semibold text-base hover:bg-gold/90 transition-colors mt-3"
              >
                Visit Profile →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;
