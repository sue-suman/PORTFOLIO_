import { GraduationCap, BookOpen, Sparkles } from "lucide-react";

const About = () => {
  const education = [
    {
      degree: "Bachelor of Technology (Computer Science)",
      institution: "Maharishi Dayanand University",
      years: "2021–2025",
    },
    {
      degree: "Secondary Education",
      institution: "Kendriya Vidyalaya No.2 Delhi Cantt",
      years: "2017–2021",
    },
    {
      degree: "Primary Education",
      institution: "Kendriya Vidyalaya No.1 Pathankot",
      years: "2008–2017",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">About Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Bio Section */}
            <div className="card-dreamy animate-fade-in space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">My Journey</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                I'm a UI/UX Designer and Webflow Developer based in New York, creating modern,
                user-friendly websites that bring ideas to life.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                I am currently working at a digital agency creating visuals for a well-known coffee
                brand and side hustling as a freelancer, ready for new challenges.
              </p>
              <div className="pt-4 border-t border-border/50">
                <p className="text-lg font-medium text-primary">10+ Years of Experience</p>
              </div>
            </div>

            {/* Quote Card */}
            <div className="card-dreamy animate-fade-in bg-gradient-to-br from-primary/10 to-accent/10 flex flex-col justify-center">
              <Sparkles className="w-12 h-12 text-secondary mb-4" />
              <blockquote className="text-2xl font-semibold text-foreground leading-relaxed">
                "I believe the bridge between art and logic is content creation."
              </blockquote>
            </div>
          </div>

          {/* Education Section */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h3 className="text-3xl font-semibold">Education</h3>
            </div>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="card-dreamy hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                      <p className="text-muted-foreground">{edu.institution}</p>
                    </div>
                    <span className="text-sm font-medium text-primary bg-primary/10 px-4 py-1 rounded-full w-fit">
                      {edu.years}
                    </span>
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

export default About;
