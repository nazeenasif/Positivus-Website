import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Logos from "./components/logos";
import Services from "@/app/services/page";
import Working_Process from "@/app/working process/page";
import Contact from "@/app/contact us/page";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Logos />
      <Services />
      <Working_Process />
      <Contact />
      <Footer />
    </>
  );
}
