import Image from "next/image";
import MainBanner from "./components/MainBanner";
import Footer from "./components/Footer";
import About from "./components/About";
import Services from "./components/Services";


export default function Home() {
  
  return (
      <>
      <MainBanner />
      <Services/>
      <About/>
      <Footer /></>
  );
  
}
