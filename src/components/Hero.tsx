import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary/50" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-40 sm:w-64 h-40 sm:h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-56 sm:w-96 h-56 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4 py-14 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-accent mb-3 sm:mb-4 animate-fade-in">
            Premium Fashion
          </p>
          
          <h1 className="font-display text-3xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4 sm:mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Elevate Your
            <br />
            <span className="text-gradient">Style Game</span>
          </h1>
          
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover curated fashion pieces that define elegance. Quality craftsmanship meets contemporary design at White Fidel Integrated Services.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Shop Collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/20 hover:bg-secondary"
            >
              New Arrivals
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
