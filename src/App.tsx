import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Products } from '@/components/Products';
import { Comparison } from '@/components/Comparison';
import { Android } from '@/components/Android';
import { Gallery } from '@/components/Gallery';
import { Features } from '@/components/Features';
import { ChatbotSection } from '@/components/ChatbotSection';
import { Pricing } from '@/components/Pricing';
import { HowItWorks } from '@/components/HowItWorks';
import { TrialCTA } from '@/components/TrialCTA';
import { FAQ } from '@/components/FAQ';
import { Support } from '@/components/Support';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { PurchaseToast, type PurchaseEvent } from '@/components/PurchaseToast';

// Funcionalidade preparada para notificações de compras confirmadas.
// Renderiza nada enquanto não houver eventos reais — sem simular vendas.
const PURCHASE_EVENTS: PurchaseEvent[] = [];

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Comparison />
        <Android />
        <Gallery />
        <Features />
        <ChatbotSection />
        <Pricing />
        <HowItWorks />
        <TrialCTA />
        <FAQ />
        <Support />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <PurchaseToast events={PURCHASE_EVENTS} />
    </div>
  );
}
