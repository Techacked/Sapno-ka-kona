import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { apiRequest, type Review } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

export const Reviews = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    rating: 5,
    text: "",
  });

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["reviews"],
    queryFn: () => apiRequest<{ success: boolean; reviews: Review[] }>("/reviews"),
    staleTime: 60_000,
  });

  const reviews = data?.reviews || [];

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next && user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.name,
        email: prev.email || user.email,
        location: prev.location || user.city || "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>("/reviews", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      toast.success(res.message);
      setFormData({ name: "", email: "", location: "", rating: 5, text: "" });
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  };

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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Real stories from satisfied clients who trusted us with their spaces
          </p>

          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="border-primary/40 hover:bg-primary/10 text-foreground"
              >
                Share Your Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-primary/20 max-w-md">
              <DialogHeader>
                <DialogTitle className="font-heading text-2xl">
                  Write a Review
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                <div>
                  <Label htmlFor="review-name">Full Name *</Label>
                  <Input
                    id="review-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-input border-primary/20 mt-1"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="review-location">City *</Label>
                    <Input
                      id="review-location"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="bg-input border-primary/20 mt-1"
                      placeholder="Delhi"
                    />
                  </div>
                  <div>
                    <Label>Rating *</Label>
                    <div className="flex gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= formData.rating
                                ? "fill-primary text-primary"
                                : "text-muted-foreground"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="review-email">Email (Optional)</Label>
                  <Input
                    id="review-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-input border-primary/20 mt-1"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <Label htmlFor="review-text">Your Review *</Label>
                  <Textarea
                    id="review-text"
                    required
                    minLength={10}
                    value={formData.text}
                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                    className="bg-input border-primary/20 mt-1 min-h-24"
                    placeholder="Tell us about your interior design experience..."
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary/90 text-foreground"
                >
                  {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Submit Review
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Reviews appear on our website after quick admin approval.
                </p>
              </form>
            </DialogContent>
          </Dialog>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, idx) => (
              <Skeleton key={idx} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : isError ? (
          <div role="alert" className="text-center py-16 text-destructive">
            <p>{error instanceof Error ? error.message : "Reviews could not be loaded."}</p>
            <Button variant="link" onClick={() => refetch()} className="mt-2">
              Retry
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full flex flex-col bg-background hover:bg-secondary/10 transition-smooth shadow-soft hover:shadow-elegant border border-primary/10">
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
        )}
      </div>
    </section>
  );
};
