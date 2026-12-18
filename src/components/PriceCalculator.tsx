import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

export const PriceCalculator = () => {
  const [roomType, setRoomType] = useState("");
  const [area, setArea] = useState("");
  const [style, setStyle] = useState("");
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const calculatePrice = async () => {
    if (!roomType || !area || !style) {
      toast.error("Please select room type, area, and style preference.");
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest<{
        success: boolean;
        estimate: { estimatedCost: number };
      }>("/calculator/estimate", {
        method: "POST",
        body: JSON.stringify({ roomType, area: Number(area), style }),
      });
      setEstimatedCost(res.estimate.estimatedCost);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not calculate estimate.");
    } finally {
      setLoading(false);
    }
  };

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="calculator" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Price Calculator
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get an instant estimate for your interior design project
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-8 bg-card shadow-elegant border border-primary/20">
            <div className="space-y-6">
              <div>
                <Label htmlFor="roomType" className="text-base mb-2 block">Room Type</Label>
                <Select value={roomType} onValueChange={setRoomType}>
                  <SelectTrigger id="roomType" className="bg-input border-primary/20">
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent className="bg-background border-primary/20">
                    <SelectItem value="Living Room">Living Room</SelectItem>
                    <SelectItem value="Bedroom">Bedroom</SelectItem>
                    <SelectItem value="Kitchen">Kitchen</SelectItem>
                    <SelectItem value="Office">Office</SelectItem>
                    <SelectItem value="Dining Room">Dining Room</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="area" className="text-base mb-2 block">Area (sq. ft.)</Label>
                <Input
                  id="area"
                  type="number"
                  min={1}
                  placeholder="Enter area in square feet"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="bg-input border-primary/20"
                />
              </div>

              <div>
                <Label htmlFor="style" className="text-base mb-2 block">Style Preference</Label>
                <Select value={style} onValueChange={setStyle}>
                  <SelectTrigger id="style" className="bg-input border-primary/20">
                    <SelectValue placeholder="Select style" />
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

              <Button
                onClick={calculatePrice}
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 text-foreground shadow-soft hover:shadow-elegant transition-smooth text-lg py-6"
              >
                {loading && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
                Calculate Estimate
              </Button>

              {estimatedCost !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 bg-secondary/20 rounded-xl border border-secondary/30"
                >
                  <p className="text-center text-lg mb-2">Estimated Cost</p>
                  <p className="text-center text-4xl font-heading font-bold text-primary">
                    ₹{estimatedCost.toLocaleString("en-IN")}
                  </p>
                  <p className="text-center text-sm text-muted-foreground mt-2">
                    *This is an approximate estimate. Final cost may vary.
                  </p>
                  <div className="text-center mt-4">
                    <Button
                      variant="outline"
                      onClick={scrollToBooking}
                      className="border-primary/40 hover:bg-primary/10"
                    >
                      Book Consultation for Exact Quote
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
