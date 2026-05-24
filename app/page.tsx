import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Jobs from "@/components/Jobs";
import Team from "@/components/Team";
import Blog from "@/components/Blog";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Jobs />
        <Team />
        <Blog />
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}
