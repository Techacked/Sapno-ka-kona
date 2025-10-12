import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const reviews = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Sapnon Ka Kona transformed our home beautifully! The attention to detail and professionalism was outstanding.",
    location: "Mumbai"
  },
  {
    name: "Rahul Verma",
    rating: 5,
    text: "Excellent service! They understood our vision perfectly and delivered beyond our expectations.",
    location: "Delhi"
  },
  {
    name: "Anita Desai",
    rating: 5,
    text: "The modular kitchen design is both functional and stunning. Highly recommend their services!",
    location: "Bangalore"
  },
  {
    name: "Vikram Singh",
    rating: 5,
    text: "Professional team with creative ideas. Our office space looks amazing now!",
    location: "Pune"
  }
];

export const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from satisfied clients who trusted us with their spaces
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full bg-background hover:bg-secondary/10 transition-smooth shadow-soft hover:shadow-elegant border border-primary/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "{review.text}"
                </p>
                <div className="mt-auto">
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
