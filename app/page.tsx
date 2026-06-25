import dynamic from "next/dynamic";
import { HeroSection } from "@/sections/HeroSection";
import { TrustStrip } from "@/sections/TrustStrip";

const AboutSection = dynamic(() =>
  import("@/sections/AboutSection").then((mod) => ({ default: mod.AboutSection })),
);
const WhyChooseSection = dynamic(() =>
  import("@/sections/WhyChooseSection").then((mod) => ({ default: mod.WhyChooseSection })),
);
const CoursesSection = dynamic(() =>
  import("@/sections/CoursesSection").then((mod) => ({ default: mod.CoursesSection })),
);
const TestimonialsSection = dynamic(() =>
  import("@/sections/TestimonialsSection").then((mod) => ({ default: mod.TestimonialsSection })),
);
const FAQSection = dynamic(() =>
  import("@/sections/FAQSection").then((mod) => ({ default: mod.FAQSection })),
);
const DemoRequestSection = dynamic(() =>
  import("@/sections/DemoRequestSection").then((mod) => ({ default: mod.DemoRequestSection })),
);
const ContactSection = dynamic(() =>
  import("@/sections/ContactSection").then((mod) => ({ default: mod.ContactSection })),
);
const FooterSection = dynamic(() =>
  import("@/sections/FooterSection").then((mod) => ({ default: mod.FooterSection })),
);

export default function Home() {
  return (
    <main className="relative min-h-screen bg-canvas">
      <HeroSection />
      <TrustStrip />
      <AboutSection />
      <WhyChooseSection />
      <CoursesSection />
      <TestimonialsSection />
      <FAQSection />
      <DemoRequestSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
