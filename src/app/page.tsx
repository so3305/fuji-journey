import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import About from "@/components/About";
import Spots from "@/components/Spots";
import Seasons from "@/components/Seasons";
import Activities from "@/components/Activities";
import ModelCourse from "@/components/ModelCourse";
import Access from "@/components/Access";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <About />
        <Spots />
        <Seasons />
        <Activities />
        <ModelCourse />
        <Access />
      </main>
      <Footer />
    </>
  );
}
