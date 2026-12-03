import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import Index from "./pages/Index.tsx";
import Menu from "./pages/Menu.tsx";
import Gallery from "./pages/Gallery.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Order from "./pages/Order.tsx";
import FAQ from "./pages/FAQ.tsx";
import NotFound from "./pages/NotFound.tsx";
import InterviewQuestions from "./pages/InterviewQuestions.tsx";
import Internship from "./pages/Internship.tsx";
import MyDocuments from "./pages/MyDocuments.tsx";

const queryClient = new QueryClient();

const wrap = (el: JSX.Element) => <Layout>{el}</Layout>;

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/menu" element={wrap(<Menu />)} />
            <Route path="/gallery" element={wrap(<Gallery />)} />
            <Route path="/about" element={wrap(<About />)} />
            <Route path="/contact" element={wrap(<Contact />)} />
            <Route path="/order" element={wrap(<Order />)} />
            <Route path="/faq" element={wrap(<FAQ />)} />
            <Route path="/interview-questions" element={wrap(<InterviewQuestions />)} />
            <Route path="/internship" element={wrap(<Internship />)} />
            <Route path="/my-documents" element={wrap(<MyDocuments />)} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
