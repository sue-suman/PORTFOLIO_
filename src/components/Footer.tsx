import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <p className="text-2xl font-bold text-gradient">Shradha</p>
          <p className="text-sm text-primary-foreground/70">
            Video Editor & Graphic Designer
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-primary-foreground/60">
            <span>©{currentYear} Made with</span>
            <Heart className="w-4 h-4 fill-secondary text-secondary animate-pulse" />
            <span>by Shradha</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
