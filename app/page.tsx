import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/hero';
import QuickActions from '@/components/sections/quick-actions';
import Services from '@/components/sections/services';
import Pricing from '@/components/sections/pricing';
import HowItWorks from '@/components/sections/how-it-works';
import OrderForm from '@/components/sections/order-form';
import Tracking from '@/components/sections/tracking';
import Testimonials from '@/components/sections/testimonials';
import CTA from '@/components/sections/cta';
import Footer from '@/components/sections/footer';
import FloatingElements from '@/components/FloatingElements';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <QuickActions />
      <Services />
      <Pricing />
      <HowItWorks />
      <OrderForm />
      <Tracking />
      <Testimonials />
      <CTA />
      <Footer />
      <FloatingElements />
    </main>
  );
}
