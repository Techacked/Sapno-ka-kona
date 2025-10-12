import { useState } from "react";
import { motion } from "framer-motion";
import { Home, Utensils, Briefcase, Wrench, Layout, View } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const services = [
  {
    icon: Home,
    title: "Home Interiors",
    description: "Transform your house into a dream home with our bespoke interior design solutions.",
    details: "Our home interior services include living room design, bedroom design, dining room setup, and complete home makeovers. We focus on creating spaces that reflect your personality while ensuring maximum comfort and functionality."
  },
  {
    icon: Utensils,
    title: "Modular Kitchen",
    description: "Modern, functional kitchens designed for your lifestyle and cooking needs.",
    details: "We design and install premium modular kitchens with smart storage solutions, high-quality materials, and contemporary designs. Our kitchens are built to last and make cooking a delightful experience."
  },
  {
    icon: Briefcase,
    title: "Office Design",
    description: "Create productive and inspiring workspaces for your business.",
    details: "From corporate offices to home offices, we design spaces that boost productivity and reflect your brand identity. Our designs incorporate ergonomic furniture, proper lighting, and efficient space utilization."
  },
  {
    icon: Wrench,
    title: "Renovation",
    description: "Give your existing space a fresh new look with our renovation services.",
    details: "Whether it's a complete overhaul or minor updates, our renovation services breathe new life into your spaces. We handle everything from planning to execution, ensuring minimal disruption to your daily life."
  },
  {
    icon: Layout,
    title: "Space Planning",
    description: "Optimize your space with intelligent layout and design planning.",
    details: "Our space planning services ensure every square foot of your property is utilized efficiently. We create functional layouts that enhance flow, maximize storage, and improve the overall aesthetics of your space."
  },
  {
    icon: View,
    title: "360° Visible Design",
    description: "Experience your space in immersive 360-degree virtual reality before construction.",
    details: "coming-soon"
  }
];

export const Services = () => {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to your unique needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedService(service)}
              className="group cursor-pointer bg-background rounded-2xl p-8 shadow-soft hover:shadow-elegant hover:bg-secondary/10 transition-smooth border border-primary/10"
            >
              <div className="mb-6 w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-bounce">
                <service.icon className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
                {service.description}
              </p>
              <div className="mt-4 text-primary font-medium group-hover:translate-x-2 transition-smooth inline-block">
                Learn more →
              </div>
            </motion.div>
          ))}
        </div>

        {/* Service Details Modal */}
        <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
          <DialogContent className="bg-card max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-3xl font-heading">
                {selectedService?.title}
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground pt-4">
                {selectedService?.details === "coming-soon" ? (
                  <div className="text-center py-8">
                    <div className="text-5xl mb-4">🚀</div>
                    <p className="text-2xl font-heading font-semibold text-foreground mb-2">Coming Soon!</p>
                    <p className="text-muted-foreground">We're working on bringing you immersive 360° design experiences.</p>
                  </div>
                ) : (
                  selectedService?.details
                )}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
