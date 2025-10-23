import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import HomeInteriors from "./pages/services/HomeInteriors";
import ModularKitchen from "./pages/services/ModularKitchen";
import OfficeDesign from "./pages/services/OfficeDesign";
import Renovation from "./pages/services/Renovation";
import SpacePlanning from "./pages/services/SpacePlanning";
import Visible360 from "./pages/services/Visible360";
import ModernLivingRoom from "./pages/portfolio/ModernLivingRoom";
import ContemporaryKitchen from "./pages/portfolio/ContemporaryKitchen";
import OfficeSpace from "./pages/portfolio/OfficeSpace";
import LuxuryBedroom from "./pages/portfolio/LuxuryBedroom";
import DiningArea from "./pages/portfolio/DiningArea";
import HomeOffice from "./pages/portfolio/HomeOffice";
import CustomDecorProject from "./pages/portfolio/CustomDecorProject";
import { BookingForm } from "./components/BookingForm";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Service pages */}
          <Route path="/services/home-interiors" element={<HomeInteriors />} />
          <Route path="/services/modular-kitchen" element={<ModularKitchen />} />
          <Route path="/services/office-design" element={<OfficeDesign />} />
          <Route path="/services/renovation" element={<Renovation />} />
          <Route path="/services/space-planning" element={<SpacePlanning />} />
          <Route path="/services/360-visible-design" element={<Visible360 />} />
          {/* Portfolio pages */}
          <Route path="/portfolio/modern-living-room" element={<ModernLivingRoom />} />
          <Route path="/portfolio/contemporary-kitchen" element={<ContemporaryKitchen />} />
          <Route path="/portfolio/office-space" element={<OfficeSpace />} />
          <Route path="/portfolio/luxury-bedroom" element={<LuxuryBedroom />} />
          <Route path="/portfolio/dining-area" element={<DiningArea />} />
          <Route path="/portfolio/home-office" element={<HomeOffice />} />
          <Route path="/portfolio/custom-decor-project" element={<CustomDecorProject />} />
          {/* Booking Form Route */}
          <Route path="/booking" element={<BookingForm />} />
          {/* Custom Decor service */}
          
          
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
