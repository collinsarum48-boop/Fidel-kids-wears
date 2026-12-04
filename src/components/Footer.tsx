import { MessageCircle, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-3">
              White Fidel <span className="text-accent">Integrated Services</span>
            </h3>
            <p className="text-primary-foreground/70 mb-5 text-sm sm:text-base">
              Premium fashion for those who appreciate quality and style. Elevate your wardrobe with our curated collection.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/2349157286574"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-[hsl(var(--whatsapp))] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li>
                <button onClick={() => scrollTo("collection")} className="hover:text-primary-foreground transition-colors">
                  Shop Collection
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("about")} className="hover:text-primary-foreground transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("contact")} className="hover:text-primary-foreground transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3">Get in Touch</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li>
                <a
                  href="https://wa.me/2349157286574"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-foreground transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: +234 915 728 6574
                </a>
              </li>
              <li className="pt-2">
                Have questions? Reach out on WhatsApp for instant support!
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-primary-foreground/50 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} White Fidel Integrated Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
