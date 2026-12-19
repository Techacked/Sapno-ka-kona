import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ServiceDetail from "./pages/services/ServiceDetail";
import ProjectDetail from "./pages/portfolio/ProjectDetail";
import CustomDecorProject from "./pages/portfolio/CustomDecorProject";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ResetPassword from "./pages/ResetPassword";
import { BookingForm } from "./components/BookingForm";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />

            {/* Dynamic Service Detail pages (powered by MongoDB) */}
            <Route path="/services/:slug" element={<ServiceDetail />} />

            {/* Keep custom design submission page on its dedicated route */}
            <Route path="/portfolio/custom-decor-project" element={<CustomDecorProject />} />
            {/* Dynamic Portfolio Project Detail pages (powered by MongoDB) */}
            <Route path="/portfolio/:slug" element={<ProjectDetail />} />

            {/* Booking Form Route */}
            <Route path="/booking" element={<BookingForm />} />

            {/* Auth & Password Reset */}
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* Protected Customer Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Admin Dashboard */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
