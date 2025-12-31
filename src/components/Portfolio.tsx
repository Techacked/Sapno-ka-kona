import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const portfolioImages = [
  {
    id: 1,
    title: "Modern Living Room",
    category: "Residential",
    image: "/images/living-room.jpg",
  },
  {
    id: 2,
    title: "Contemporary Kitchen",
    category: "Kitchen",
    image: "/images/kitchen.jpg",
  },
  {
    id: 6,
    title: "Home Office",
    category: "Office",
    image: "/images/home.jpg",
  },
  {
    id: 7,
    title: "Custom Decor Project",
    category: "Decor",
    image: "/images/decor.webp",
  },
];

export const Portfolio = () => {
  const navigate = useNavigate();

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Heading */}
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                const slugMap = {
                  1: "/portfolio/modern-living-room",
                  2: "/portfolio/contemporary-kitchen",
                  6: "/portfolio/home-office",
                  7: "/portfolio/custom-decor-project",
                };
                navigate(slugMap[item.id]);
              }}
              className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-soft hover:shadow-elegant transition-smooth bg-cover bg-center"
              style={{
                backgroundImage: `url(${item.image})`,
              }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition-smooth"></div>

              {/* Text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative z-10 text-center text-white p-6">
                  <h3 className="text-xl font-heading font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/80">
                    {item.category}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
