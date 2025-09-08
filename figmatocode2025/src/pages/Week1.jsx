import Features from "../components/Features";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/NavBar";
import TrustSection from "../components/TrustSection";

export default function Week1() {
  return (
    <div className=" text-[#ECECEC]">
    <Navbar/>
    <Hero/>
    <TrustSection />
    <Features/>
    <Footer/>
    </div>
  );
}
