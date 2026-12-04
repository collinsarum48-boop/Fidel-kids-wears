import { Award, Truck, ShieldCheck, Heart } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every piece is crafted with the finest materials for lasting comfort and style.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "We deliver across Nigeria with speed and care, right to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Brand",
    description: "Join thousands of happy customers who trust White Fidel Integrated Services for their wardrobe.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Each design is thoughtfully curated to help you express your unique style.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-2">
            About Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Why White Fidel Integrated Services?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            At White Fidel Integrated Services, we believe fashion is more than clothing — it's confidence, expression, and identity. We bring you premium adult and children's fashion at prices that make sense.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-background rounded-xl p-6 text-center shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
