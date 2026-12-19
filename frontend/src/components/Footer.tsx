import { useState } from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; message: string }>("/enquiries", {
        method: "POST",
        body: JSON.stringify({
          type: "newsletter",
          email: email.trim(),
          subject: "Quick Query from Footer",
          message: "Customer requested a callback / design follow-up via the footer query form.",
        }),
      });
      toast.success("Subscribed successfully!", {
        description: res.message || "Thank you for contacting Sapnon Ka Kona.",
      });
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send query.");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickLink = (link: string) => {
    const sectionMap: Record<string, string> = {
      Services: "#services",
      Portfolio: "#portfolio",
      Reviews: "#reviews",
      Calculator: "#calculator",
      "Book Now": "#booking",
    };
    const sectionId = sectionMap[link];
    if (sectionId) {
      const element = document.querySelector(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-card border-t border-primary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Sapnon Ka Kona
            </h3>
            <p className="text-muted-foreground mb-4">
              Transform your space into a dream with our premium interior design services.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" size="icon" className="border-primary/20 hover:bg-primary/10">
                <Facebook className="w-4 h-4" />
              </Button>
              <a
                href="https://www.instagram.com/sapnonkakona/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sapnon Ka Kona on Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-primary/20 hover:bg-primary/10 text-current"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <Button variant="outline" size="icon" className="border-primary/20 hover:bg-primary/10">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Services", "Portfolio", "Reviews", "Calculator", "Book Now"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleQuickLink(link)}
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                +91 9821713659
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                info@sapnonkakona.com
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                Delhi, India
              </li>
            </ul>
          </div>

          {/* Newsletter / Query */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Send query</h4>
            <p className="text-muted-foreground mb-4">
              Send us your interior design ideas or questions, and we'll get back to you.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-2">
              <Input
                type="email"
                placeholder="Your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-input border-primary/20"
              />
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary/90 text-foreground"
              >
                {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Send
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Sapnon Ka Kona. All rights reserved.
          </p>
          <Button
            onClick={scrollToTop}
            variant="outline"
            className="border-primary/20 hover:bg-primary/10"
          >
            Back to Top ↑
          </Button>
        </div>
      </div>
    </footer>
  );
};
