import { ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const projects = [
    {
      title: "EOXS Product Demos",
      description: "50+ consistent long-form videos for software tutorials",
      category: "Tutorial Series",
      platform: "YouTube",
      color: "from-primary/20 to-accent/20",
    },
    {
      title: "The Energy of Us",
      description: "Short-form paint art edits for Instagram",
      category: "Creative Content",
      platform: "Instagram",
      color: "from-accent/20 to-secondary/20",
    },
    {
      title: "Genzee Dance Group",
      description: "BTS and blooper videos with authentic storytelling",
      category: "Behind the Scenes",
      platform: "Instagram",
      color: "from-secondary/20 to-highlight/20",
    },
    {
      title: "Everrsuze Personal Brand",
      description: "Creative personal content and visual storytelling",
      category: "Brand Content",
      platform: "Multi-Platform",
      color: "from-highlight/20 to-primary/20",
    },
    {
      title: "Suzzan Off The Radar",
      description: "Experimental editing showcase",
      category: "Experimental",
      platform: "Instagram",
      color: "from-primary/20 to-secondary/20",
    },
    {
      title: "Kalpnsuze Talk Show",
      description: "Emotionally resonant edits for interview series",
      category: "Talk Show",
      platform: "YouTube",
      color: "from-accent/20 to-primary/20",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Recent Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you need a striking portfolio, a functional website, or a custom solution, I'm here to deliver results that align with your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="card-dreamy animate-fade-in group overflow-hidden breathe-animation"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Thumbnail Placeholder with Gradient */}
                <div
                  className={`relative h-56 rounded-xl bg-gradient-to-br ${project.color} mb-6 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-foreground/10" />
                  <div className="relative z-10 w-16 h-16 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center shadow-[var(--shadow-glow)] group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-primary ml-1" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {project.platform}
                    </span>
                    <span className="text-xs text-muted-foreground">{project.category}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {project.description}
                  </p>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-4 group-hover:bg-primary/10 transition-colors duration-300"
                  >
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <p className="text-muted-foreground italic">
              "Your creative process is constantly evolving, shaped by the beauty of nature, and the bold expressions of modern art, allowing your designs to balance structure and creativity."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
