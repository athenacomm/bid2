
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { StrictMode } from "react";
import { HelmetProvider } from 'react-helmet-async';
import Index from "./pages/Index";
import SearchPage from "./pages/SearchPage";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FeaturedSuppliers from "./pages/FeaturedSuppliers";
import FeaturedBuyers from "./pages/FeaturedBuyers";
import SeeFeaturedSuppliers from "./pages/SeeFeaturedSuppliers";
import SeeFeaturedBuyers from "./pages/SeeFeaturedBuyers";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import NotFound from "./pages/NotFound";
import SignInPage from "./components/SignIn";
import SignUpPage from "./components/SignUp";
import UserProfilePage from "./components/UserProfile";
import AuthGuard from "./components/AuthGuard";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import FrameworkDetailsBySlug from "./pages/FrameworkDetailsBySlug";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/search" element={
              <ProtectedRoute>
                <SearchPage />
              </ProtectedRoute>
            } />
            <Route path="/frameworks/:slug" element={<FrameworkDetailsBySlug />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/featured-suppliers" element={<FeaturedSuppliers />} />
            <Route path="/featured-buyers" element={<FeaturedBuyers />} />
            <Route path="/see-featured-suppliers" element={<SeeFeaturedSuppliers />} />
            <Route path="/see-featured-buyers" element={<SeeFeaturedBuyers />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogDetail />} />
            
            {/* Authentication Routes */}
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/profile" element={
              <AuthGuard>
                <UserProfilePage />
              </AuthGuard>
            } />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>
);

export default App;
