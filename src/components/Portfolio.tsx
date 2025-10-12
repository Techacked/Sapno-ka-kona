import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const portfolioImages = [
  { id: 1, title: "Modern Living Room", category: "Residential" },
  { id: 2, title: "Contemporary Kitchen", category: "Kitchen" },
  { id: 3, title: "Office Space", category: "Commercial" },
  { id: 4, title: "Luxury Bedroom", category: "Residential" },
  { id: 5, title: "Dining Area", category: "Residential" },
  { id: 6, title: "Home Office", category: "Office" },
];

export const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of stunning interior design projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedImage(item.id)}
              className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-soft hover:shadow-elegant transition-smooth"
            >
              <div className="absolute inset-0 bg-gradient-primary opacity-20 group-hover:opacity-40 transition-smooth"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-foreground p-6">
                  <h3 className="text-xl font-heading font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/30 transition-smooth"></div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-primary hover:bg-primary/90 transition-smooth"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-w-4xl w-full aspect-video bg-card rounded-2xl shadow-elegant flex items-center justify-center">
              <p className="text-2xl font-heading">
                {portfolioImages.find(img => img.id === selectedImage)?.title}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
