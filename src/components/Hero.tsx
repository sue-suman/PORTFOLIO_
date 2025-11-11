import { ArrowRight, Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroForest from "@/assets/hero-forest.jpg";
import { useEffect, useState } from "react";

const Hero = () => {
  const [fireflies, setFireflies] = useState<Array<{ left: string; top: string; delay: string }>>([]);
  const [floatingShapes, setFloatingShapes] = useState<Array<{ left: string; top: string; delay: string; duration: string }>>([]);

  useEffect(() => {
    // Generate random firefly positions
    const flies = Array.from({ length: 20 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
    }));
    setFireflies(flies);

    // Generate floating geometric shapes
    const shapes = Array.from({ length: 8 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${8 + Math.random() * 6}s`,
    }));
    setFloatingShapes(shapes);
  }, []);

  const scrollToPortfolio = () => {
    const element = document.querySelector("#portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(77, 150, 120, 0.2), rgba(225, 170, 90, 0.15)), url(${heroForest})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background/60 pointer-events-none" />
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingShapes.map((shape, index) => (
          <div
            key={`shape-${index}`}
            className={`absolute w-20 h-20 ${index % 3 === 0 ? 'rounded-full' : index % 3 === 1 ? 'rounded-lg rotate-45' : 'rounded-lg'} opacity-10 bg-gradient-to-br from-primary to-accent`}
            style={{
              left: shape.left,
              top: shape.top,
              animation: `float ${shape.duration} ease-in-out infinite`,
              animationDelay: shape.delay,
            }}
          />
        ))}
      </div>

      {/* Fireflies */}
      <div className="absolute inset-0 pointer-events-none">
        {fireflies.map((fly, index) => (
          <div
            key={index}
            className="firefly"
            style={{
              left: fly.left,
              top: fly.top,
              animationDelay: fly.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Glass morphism card wrapper */}
          <div className="backdrop-blur-xl bg-background/20 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 animate-fade-in">
            {/* Profile Image with modern design */}
            <div className="mb-10 flex justify-center relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500 animate-glow-pulse" />
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-primary via-accent to-golden shadow-[var(--shadow-elegant)] flex items-center justify-center text-5xl md:text-6xl font-bold text-primary-foreground ring-4 ring-white/20 ring-offset-4 ring-offset-background/50 group-hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
                <span className="relative">S</span>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-2 right-1/2 translate-x-1/2 backdrop-blur-md bg-accent/90 px-4 py-1.5 rounded-full text-xs font-semibold text-accent-foreground shadow-lg border border-white/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Available for Work
              </div>
            </div>

            {/* Heading with enhanced typography */}
            <div className="text-center mb-8 space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="inline-block text-gradient animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  A Bridge Between
                </span>
                <br />
                <span className="inline-block text-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  Art and Logic
                </span>
              </h1>

              <p className="text-xl md:text-3xl font-semibold text-gradient animate-fade-in" style={{ animationDelay: '0.3s' }}>
                Where Content Comes to Life
              </p>
            </div>

            {/* Description with glass card */}
            <div className="max-w-3xl mx-auto mb-10">
              <div className="backdrop-blur-md bg-card/40 rounded-2xl p-6 border border-white/10 shadow-lg animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <p className="text-base md:text-lg text-card-foreground/90 leading-relaxed">
                  I'm a professional video editor and graphic designer. I work on long and short form
                  content, blending storytelling with visual design to create content that connects and
                  resonates.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button
                onClick={scrollToPortfolio}
                size="lg"
                className="group bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground px-8 py-6 text-base md:text-lg rounded-full shadow-[var(--shadow-glow)] hover:shadow-2xl transition-all duration-500 hover:scale-105 font-semibold"
              >
                Explore My Work
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="group backdrop-blur-md bg-background/20 border-2 border-white/30 hover:bg-background/40 text-foreground px-8 py-6 text-base md:text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 font-semibold"
                onClick={() => {
                  const element = document.querySelector("#portfolio");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Watch Showreel
              </Button>
            </div>
          </div>

          {/* Stats or highlights - modern cards */}
          <div className="grid grid-cols-3 gap-4 mt-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
            {[
              { label: 'Projects', value: '40+' },
              { label: 'Years', value: '2+' },
              { label: 'Happy Clients', value: '15+' }
            ].map((stat, index) => (
              <div 
                key={index}
                className="backdrop-blur-md bg-background/20 rounded-2xl p-4 border border-white/10 hover:bg-background/30 transition-all duration-300 hover:scale-105 text-center group"
              >
                <div className="text-2xl md:text-3xl font-bold text-gradient group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modern scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="backdrop-blur-md bg-background/20 border border-white/20 rounded-full p-2">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
