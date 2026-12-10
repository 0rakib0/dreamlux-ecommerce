import BedroomSet from "@/components/HomePage/BedroomCollection/BedroomSet";
import CategorySection from "@/components/HomePage/categorySection/CategorySection";
import ExclusiveSofa from "@/components/HomePage/ExclusiveSoofa/ExclusiveSofa";
import FAQ from "@/components/HomePage/Faq/Faq";
import FinalCTA from "@/components/HomePage/FinalCTA/FinalCTA";
import HeroSection from "@/components/HomePage/heroSection/HeroSection";
import HowToOrder from "@/components/HomePage/HowToOrder/HowOrder";
import ModernBed from "@/components/HomePage/modernBed/ModernBed";
import OurRecentWork from "@/components/HomePage/OurRecentWoork/OurRecentWork";
import Service from "@/components/HomePage/ServisesSection/Service";
import Testimonial from "@/components/HomePage/Testimonial/Testimonial";
import WhyDreamlux from "@/components/HomePage/WhyDreamLux/WhyDreamlux";
import Footer from "@/components/shared/Footer/Footer";
import MobileBottomNav from "@/components/shared/navBar.jsx/BottomBar";
import NavBar from "@/components/shared/navBar.jsx/NavBar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EDF5F2] text-[#183B38]">

      {/* NAVBAR — Can be moved to components/layout/Navbar.jsx */}
      <NavBar></NavBar>

      <MobileBottomNav></MobileBottomNav>

      {/* HERO BANNER SECTION */}
      <HeroSection></HeroSection>

      {/* Services Section */}

      <Service></Service>

      {/* CATEGORY SECTION */}
      <CategorySection></CategorySection>

      {/* PRODUCT COLLECTION SECTIONS */}

      <div id="collections" className="bg-white">
        <ModernBed/>
      </div>

      <div id="collections" className="bg-white">
        <ExclusiveSofa></ExclusiveSofa>
      </div>

      <div id="collections" className="bg-white">
        <BedroomSet></BedroomSet>
      </div>

      {/* Why Dreamluxfurnished section */}

      <WhyDreamlux></WhyDreamlux>

      {/* Our Recent Work Section */}

      <OurRecentWork></OurRecentWork>

      {/* Testimonilas section */}

      <Testimonial></Testimonial>

      {/* How To order Section */}

      <HowToOrder></HowToOrder>

      {/* FAQ Section */}


      <FAQ></FAQ>

      {/* Final Section */}

      <FinalCTA></FinalCTA>


      {/* FOOTER — Can be moved to components/layout/Footer.jsx */}
      <Footer></Footer>

    </main>
  );
}
