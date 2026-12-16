
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import Services from "@/components/home/Services";
import Approach from "@/components/home/Approach";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <Services />
      <Approach />
      <ContactCTA />
    </main>
  );
}
