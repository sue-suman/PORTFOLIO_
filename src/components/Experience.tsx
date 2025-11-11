import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Freelance Video Editor & Designer",
      company: "Self-Employed",
      period: "Jan 2025 – Feb 2025",
      achievements: [
        "Edited BTS and blooper videos for dance group Genzee, focusing on authentic storytelling and creative flow",
        "Crafted emotionally resonant edits for Kalpnsuze's talk show",
        "Specialized in capturing genuine moments and transforming them into compelling visual narratives",
      ],
    },
    {
      title: "Video Editor Intern",
      company: "EOXS",
      period: "Feb 2025 – Jun 2025",
      achievements: [
        "Edited 40+ customer call recordings into a 5-minute cinematic success video",
        "Created product demo scripts for EOXS software modules",
        "Edited reels and visuals for the EOXS founder's brand",
        "Produced 50+ consistent long-form videos for software tutorials",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`animate-fade-in relative ${
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"
                  } md:w-1/2`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-[var(--shadow-glow)] animate-glow-pulse" />

                  <div className="card-dreamy group">
                    <div className="flex items-center gap-2 mb-3 md:justify-end">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                    </div>
                    
                    <p className="text-lg font-medium text-primary mb-2">{exp.company}</p>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 md:justify-end">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>

                    <ul className="space-y-2 text-foreground/80">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-secondary mt-1.5 text-lg">•</span>
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
