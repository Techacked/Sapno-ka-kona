import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Reviews } from "@/components/Reviews";
import { PriceCalculator } from "@/components/PriceCalculator";
import { BookingForm } from "@/components/BookingForm";
import { Chatbot } from "@/components/Chatbot";
import { AuthModal } from "@/components/AuthModal";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onLoginClick={() => setShowAuthModal(true)} />
      <Hero />
      <Services />
      <Portfolio />
      <Reviews />
      <PriceCalculator />
      <BookingForm />
      <Footer />
      <Chatbot />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
};

export default Index;
