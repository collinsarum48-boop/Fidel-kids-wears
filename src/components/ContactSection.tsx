import { MessageCircle, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-2">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            We'd Love to Hear From You
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Have questions about an order, sizing, or want a custom piece? Reach out and we'll get back to you fast.
          </p>
        </div>

        <div className="max-w-lg mx-auto space-y-5">
          <a
            href="https://wa.me/2349157286574"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-background border border-border/50 rounded-xl p-5 hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-[hsl(var(--whatsapp))]/10 flex items-center justify-center shrink-0">
              <MessageCircle className="h-6 w-6 text-[hsl(var(--whatsapp))]" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm sm:text-base group-hover:text-accent transition-colors">WhatsApp</p>
              <p className="text-muted-foreground text-sm">+234 915 728 6574</p>
            </div>
          </a>

          <div className="flex items-center gap-4 bg-background border border-border/50 rounded-xl p-5">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <MapPin className="h-6 w-6 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm sm:text-base">Location</p>
              <p className="text-muted-foreground text-sm">Lagos, Nigeria</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <Button
            size="lg"
            className="bg-[hsl(var(--whatsapp))] hover:bg-[hsl(var(--whatsapp))]/90 text-[hsl(var(--whatsapp-foreground))] px-8"
            onClick={() => window.open("https://wa.me/2349157286574", "_blank")}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};
