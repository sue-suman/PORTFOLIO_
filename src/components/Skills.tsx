import { Code2, Palette, Film, Sparkles } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Film,
      title: "Video Editing",
      skills: ["Premiere Pro", "DaVinci Resolve", "Final Cut Pro"],
      color: "text-primary",
    },
    {
      icon: Palette,
      title: "Design Tools",
      skills: ["Photoshop", "Illustrator", "InDesign"],
      color: "text-accent",
    },
    {
      icon: Sparkles,
      title: "Motion & Effects",
      skills: ["After Effects", "Motion Graphics", "Animation"],
      color: "text-secondary",
    },
    {
      icon: Code2,
      title: "Expertise",
      skills: ["Storytelling", "Color Grading", "Content Strategy"],
      color: "text-highlight",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Skills & Tools</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="card-dreamy animate-fade-in text-center group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-6 flex justify-center">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color === 'text-primary' ? 'from-primary/20 to-primary/5' : category.color === 'text-accent' ? 'from-accent/20 to-accent/5' : category.color === 'text-secondary' ? 'from-secondary/20 to-secondary/5' : 'from-highlight/20 to-highlight/5'} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${category.color}`} />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-4 text-foreground">{category.title}</h3>

                  <div className="space-y-2">
                    {category.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="px-3 py-2 bg-muted/50 rounded-lg text-sm text-foreground/80 hover:bg-muted transition-colors duration-300"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Skills Pills */}
          <div className="mt-12 flex flex-wrap justify-center gap-3 animate-fade-in">
            {[
              "Long-form Content",
              "Short-form Content",
              "YouTube",
              "Instagram",
              "Threads",
              "Platform-Specific Strategy",
            ].map((skill, index) => (
              <span
                key={index}
                className="px-5 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-border/50 rounded-full text-sm font-medium text-foreground hover:scale-105 transition-transform duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
