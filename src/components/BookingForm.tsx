import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const INITIAL_STATE = {
  name: "",
  email: "",
  phone: "",
  propertyType: "",
  propertySize: "",
  location: "",
  designStyle: "",
  budgetRange: "",
  date: "",
  time: "",
  message: "",
};

export const BookingForm = () => {
  const { user } = useAuth();
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
        location: prev.location || user.city || "",
      }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>(
        "/consultations",
        {
          method: "POST",
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            propertyType: formData.propertyType || undefined,
            propertySize: formData.propertySize || undefined,
            location: formData.location || undefined,
            designStyle: formData.designStyle || undefined,
            budgetRange: formData.budgetRange || undefined,
            preferredDate: formData.date,
            preferredTime: formData.time,
            message: formData.message,
          }),
        }
      );

      toast.success(res.message || "Your appointment has been booked successfully!", {
        description: "We'll contact you shortly to confirm the details.",
      });
      setFormData({
        ...INITIAL_STATE,
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
        location: user?.city || "",
      });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to book appointment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Book a Consultation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Schedule a meeting with our design experts to discuss your project
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-8 bg-background shadow-elegant border border-primary/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-base mb-2 block">Full Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-input border-primary/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-base mb-2 block">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-input border-primary/20"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone" className="text-base mb-2 block">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    pattern="\+?[0-9\s\x28\x29\x2e\x2d]{7,25}"
                    title="Enter a valid phone number with at least 7 digits."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-input border-primary/20"
                    placeholder="+91 1234567890"
                  />
                </div>
                <div>
                  <Label htmlFor="location" className="text-base mb-2 block">Property Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="bg-input border-primary/20"
                    placeholder="City / Area (e.g., South Delhi)"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="propertyType" className="text-base mb-2 block">Property Type</Label>
                  <Select
                    value={formData.propertyType}
                    onValueChange={(value) => setFormData({ ...formData, propertyType: value })}
                  >
                    <SelectTrigger id="propertyType" className="bg-input border-primary/20">
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border-primary/20">
                      <SelectItem value="Apartment / Flat">Apartment / Flat</SelectItem>
                      <SelectItem value="Villa / Independent House">Villa / Independent House</SelectItem>
                      <SelectItem value="Office / Commercial">Office / Commercial</SelectItem>
                      <SelectItem value="Modular Kitchen">Modular Kitchen</SelectItem>
                      <SelectItem value="Renovation">Renovation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="designStyle" className="text-base mb-2 block">Preferred Style</Label>
                  <Select
                    value={formData.designStyle}
                    onValueChange={(value) => setFormData({ ...formData, designStyle: value })}
                  >
                    <SelectTrigger id="designStyle" className="bg-input border-primary/20">
                      <SelectValue placeholder="Select design style" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border-primary/20">
                      <SelectItem value="Modern">Modern</SelectItem>
                      <SelectItem value="Contemporary">Contemporary</SelectItem>
                      <SelectItem value="Classic">Classic</SelectItem>
                      <SelectItem value="Minimalist">Minimalist</SelectItem>
                      <SelectItem value="Luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="propertySize" className="text-base mb-2 block">Property Size</Label>
                  <Input
                    id="propertySize"
                    value={formData.propertySize}
                    onChange={(e) => setFormData({ ...formData, propertySize: e.target.value })}
                    className="bg-input border-primary/20"
                    placeholder="e.g., 1200 sq. ft. / 3 BHK"
                  />
                </div>
                <div>
                  <Label htmlFor="budgetRange" className="text-base mb-2 block">Budget Range</Label>
                  <Select
                    value={formData.budgetRange}
                    onValueChange={(value) => setFormData({ ...formData, budgetRange: value })}
                  >
                    <SelectTrigger id="budgetRange" className="bg-input border-primary/20">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border-primary/20">
                      <SelectItem value="Under ₹3 Lakh">Under ₹3 Lakh</SelectItem>
                      <SelectItem value="₹3 Lakh – ₹7 Lakh">₹3 Lakh – ₹7 Lakh</SelectItem>
                      <SelectItem value="₹7 Lakh – ₹15 Lakh">₹7 Lakh – ₹15 Lakh</SelectItem>
                      <SelectItem value="₹15 Lakh – ₹30 Lakh">₹15 Lakh – ₹30 Lakh</SelectItem>
                      <SelectItem value="₹30 Lakh+">₹30 Lakh+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="date" className="text-base mb-2 block">Preferred Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    required
                    min={today.toISOString().split("T")[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-input border-primary/20"
                  />
                </div>
                <div>
                  <Label htmlFor="time" className="text-base mb-2 block">Preferred Time *</Label>
                  <Input
                    id="time"
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="bg-input border-primary/20"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="text-base mb-2 block">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-input border-primary/20 min-h-32"
                  placeholder="Tell us about your project..."
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary/90 text-foreground shadow-soft hover:shadow-elegant transition-smooth text-lg py-6"
              >
                {submitting && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
                Book Appointment
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
