import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import NotFound from "./pages/NotFound";
import Certificates from "./pages/Certificates";
import ProofPlaceholder from "./pages/ProofPlaceholder";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/proof/certificates" element={<Certificates />} />
          <Route path="/proof/papers" element={<ProofPlaceholder eyebrow="Research Record" title="Published Conference Papers" />} />
          <Route path="/proof/dbf" element={<ProofPlaceholder eyebrow="Flight Program" title="AIAA Design / Build / Fly" />} />
          <Route path="/proof/internships" element={<ProofPlaceholder eyebrow="Industry Experience" title="Aviation Industry Internships" />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
