import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const PriceCalculator = () => {
  const [roomType, setRoomType] = useState("");
  const [area, setArea] = useState("");
  const [style, setStyle] = useState("");
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);

  const calculatePrice = () => {
    if (!roomType || !area || !style) return;

    const baseRates: { [key: string]: number } = {
      "Living Room": 1500,
      "Bedroom": 1200,
      "Kitchen": 2000,
      "Office": 1800,
      "Dining Room": 1300
    };

    const styleMultipliers: { [key: string]: number } = {
      "Modern": 1.2,
      "Contemporary": 1.3,
      "Classic": 1.1,
      "Minimalist": 1.0,
      "Luxury": 1.5
    };

    const baseRate = baseRates[roomType] || 1500;
    const styleMultiplier = styleMultipliers[style] || 1.0;
    const areaNum = parseFloat(area);

    const cost = baseRate * areaNum * styleMultiplier;
    setEstimatedCost(Math.round(cost));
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
                className="w-full bg-primary hover:bg-primary/90 text-foreground shadow-soft hover:shadow-elegant transition-smooth text-lg py-6"
              >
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
                    ₹{estimatedCost.toLocaleString()}
                  </p>
                  <p className="text-center text-sm text-muted-foreground mt-2">
                    *This is an approximate estimate. Final cost may vary.
                  </p>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
