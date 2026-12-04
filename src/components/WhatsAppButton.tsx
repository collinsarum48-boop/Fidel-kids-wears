import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "+2349157286574";

export const WhatsAppButton = () => {
  const handleClick = () => {
    const message = encodeURIComponent("Hello! I'm interested in White Fidel Integrated Services products.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl whatsapp-pulse"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" />
    </button>
  );
};
