import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CheckoutProvider } from "@/contexts/CheckoutContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PractitionersPage from "./pages/PractitionersPage";
import PractitionerProfilePage from "./pages/PractitionerProfilePage";
import StudiosPage from "./pages/StudiosPage";
import PricingPage from "./pages/PricingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NewMembersPage from "./pages/NewMembersPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import DiversityPage from "./pages/DiversityPage";
import CorporateWellnessPage from "./pages/CorporateWellnessPage";
import AccountPage from "./pages/AccountPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CheckoutProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/practitioners" element={<PractitionersPage />} />
            <Route path="/practitioner/:slug" element={<PractitionerProfilePage />} />
            <Route path="/studios" element={<StudiosPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/new-members" element={<NewMembersPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/diversity" element={<DiversityPage />} />
            <Route path="/corporate-wellness" element={<CorporateWellnessPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </CheckoutProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
