import { Film, Sparkles, Target } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Film,
      title: "Video Editing & Post-Production",
      description:
        "Long and short-form content crafted for impact and emotional connection. From raw footage to polished stories, I bring your vision to life with cinematic precision.",
      features: ["Color Grading", "Sound Design", "Pacing & Flow", "Visual Effects"],
    },
    {
      icon: Sparkles,
      title: "Motion Graphics & Animation",
      description:
        "Dynamic visuals with smooth transitions and visual rhythm. Creating engaging motion content that captures attention and enhances your message.",
      features: ["2D Animation", "Text Animation", "Logo Reveals", "Transitions"],
    },
    {
      icon: Target,
      title: "Content Creation Strategy",
      description:
        "Expertise in storytelling and platform-specific content for YouTube, Instagram, and Threads. Strategic approach to content that resonates with your audience.",
      features: ["Platform Strategy", "Audience Analysis", "Content Planning", "Brand Storytelling"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">My Services</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Delivering results that align with your vision through creative storytelling and technical expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="card-dreamy animate-fade-in group"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-[var(--shadow-glow)]">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">{service.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{service.description}</p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-border/50">
                    {service.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
