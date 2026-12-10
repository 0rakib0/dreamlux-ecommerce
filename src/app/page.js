 

import BedroomSet from "@/components/HomePage/BedroomCollection/BedroomSet";
import CategorySection from "@/components/HomePage/categorySection/CategorySection";
import ExclusiveSofa from "@/components/HomePage/ExclusiveSoofa/ExclusiveSofa";
import HeroSection from "@/components/HomePage/heroSection/HeroSection";
import ModernBed from "@/components/HomePage/modernBed/ModernBed";
import Service from "@/components/HomePage/ServisesSection/Service";
import WhyDreamlux from "@/components/HomePage/WhyDreamLux/WhyDreamlux";
import MobileBottomNav from "@/components/shared/navBar.jsx/BottomBar";
import NavBar from "@/components/shared/navBar.jsx/NavBar";
import Image from "next/image";
import Link from "next/link";

/*
  DREAMLUX HOME PAGE

  Suggested structure later:
  components/
    layout/Navbar.jsx
    layout/Footer.jsx
    home/HeroBanner.jsx
    home/CategorySection.jsx
    home/ProductCollection.jsx

  IMPORTANT:
  Replace the sample image paths below with your real image filenames.
*/

// ======================================================
// PRODUCT DATA
// ======================================================



// Replace these sample filenames with the exact images in /public/images/products/
const bedImages = [
  "BD-283.jpg", "BD-285.jpg", "BD-287.jpg", "BD-292.jpg", "BD-293.jpg",
  "BD-296.jpg"
];


// ======================================================
// NAVBAR COMPONENT — Keep this separate from page sections
// ======================================================



// ======================================================
// HERO BANNER SECTION
// ======================================================

// ======================================================
// CATEGORY SECTION
// ======================================================

// ======================================================
// REUSABLE HORIZONTAL PRODUCT SLIDER
// ======================================================



// ======================================================
// FOOTER COMPONENT — Keep this separate from page sections
// ======================================================

function Footer() {
  return (
    <footer id="contact" className="bg-[#123B37] text-white py-9 mt-10">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-5 items-center">
        <div>
          <h3 className="text-xl font-bold">DreamLux Furnished</h3>
          <p className="text-xs text-white/60 mt-1">
            আমরা ঘর নয়, স্বপ্ন সাজাই।
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-5 text-xs text-white/75">
          <Link href="/" className="hover:text-white">হোম</Link>
          <Link href="/categories" className="hover:text-white">ক্যাটাগরি</Link>
          <Link href="collections" className="hover:text-white">কালেকশন</Link>
          <Link href="/" target="_blank" rel="noreferrer" className="hover:text-white">যোগাযোগ</Link>
        </div>
        <p className="text-xs text-white/60">
          © 2026 DreamLux Furnished. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ======================================================
// HOME PAGE — Main sections start here
// ======================================================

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

      {/* FOOTER — Can be moved to components/layout/Footer.jsx */}
      <Footer />

    </main>
  );
}
