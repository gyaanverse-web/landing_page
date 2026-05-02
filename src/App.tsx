import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import AIHighlight from "./components/AIHighlight";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import TrustBadges from "./components/TrustBadges";
import AdminDashboardPreview from "./components/AdminDashboardPreview";
import StudentDashboardPreview from "./components/StudentDashboardPreview";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-500/30 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <AdminDashboardPreview />
        <StudentDashboardPreview />
        <Features />
        <AIHighlight />
        <Testimonials />
        <TrustBadges />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
