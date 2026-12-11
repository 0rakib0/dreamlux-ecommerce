
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FaHome,
  FaClipboardList,
  FaWhatsapp,
  FaInfoCircle,
  FaStar,
  FaQuestionCircle,
  FaShieldAlt,
  FaFileAlt,
  FaBed,
  FaCouch,
  FaDoorClosed,
  FaUtensils,
  FaTv,
  FaColumns,
} from "react-icons/fa";

import { HiMenuAlt2, HiX } from "react-icons/hi";

const navItems = [
  { name: "হোম", icon: <FaHome />, href: "/" },
  { name: "আমাদের পণ্য", icon: <FaClipboardList /> },
  { name: "যোগাযোগ", icon: <FaWhatsapp />, href: "/contact" },
];

const categoryItems = [
  { name: "বেড", icon: <FaBed />, href: "/category/bed" },
  { name: "সোফা", icon: <FaCouch />, href: "/category/sofa" },
  { name: "বেডরুম সেট", icon: <FaBed />, href: "/category/bedroom-set" },
  { name: "আলমারি", icon: <FaDoorClosed />, href: "/category/almira" },
  { name: "ক্যাবিনেট", icon: <FaColumns />, href: "/category/cabinet" },
  { name: "ডাইনিং", icon: <FaUtensils />, href: "/category/dining" },
  { name: "ড্রেসিং টেবিল", icon: <FaColumns />, href: "/category/dressing" },
  { name: "শোকেস", icon: <FaTv />, href: "/category/showcase" },
];

const moreItems = [
  { name: "আমাদের সম্পর্কে", icon: <FaInfoCircle />, href: "/about" },
  { name: "কাস্টমার রিভিউ", icon: <FaStar />, href: "/reviews" },
  { name: "সাধারণ জিজ্ঞাসা", icon: <FaQuestionCircle />, href: "/faq" },
  { name: "Privacy Policy", icon: <FaShieldAlt />, href: "/privacy-policy" },
  { name: "Terms & Conditions", icon: <FaFileAlt />, href: "/terms" },
];

export default function MobileBottomNav() {
  const [activePopup, setActivePopup] = useState(null);

  const closePopup = () => setActivePopup(null);

  const togglePopup = (popup) => {
    setActivePopup(activePopup === popup ? null : popup);
  };

  const popupItems = activePopup === "products" ? categoryItems : moreItems;

  return (
    <>
      {/* Popup Overlay */}
      <div
        onClick={closePopup}
        className={`fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity duration-300 ${activePopup
          ? "opacity-100 visible"
          : "opacity-0 invisible pointer-events-none"
          }`}
      />

      {/* Popup */}
      <div
        className={`fixed bottom-[65px] left-0 w-full z-50 lg:hidden px-3 transition-all duration-300 ease-out ${activePopup
          ? "translate-y-0 opacity-100 visible"
          : "translate-y-8 opacity-0 invisible pointer-events-none"
          }`}
      >
        <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl p-5
    max-h-[70vh] flex flex-col">

          {/* Popup Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#0E6B66]">
                {activePopup === "products" ? "আমাদের পণ্য" : "আরো দেখুন"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                {activePopup === "products"
                  ? "আপনার পছন্দের ক্যাটাগরি বেছে নিন"
                  : "DreamLux সম্পর্কে আরো জানুন"}
              </p>
            </div>

            <button
              onClick={closePopup}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-[#EAF2EF] text-[#0E6B66] hover:bg-[#DCEBE5] transition"
              aria-label="Close menu"
            >
              <HiX size={20} />
            </button>
          </div>


          {/* Popup Items */}
          <div className="overflow-y-auto overscroll-contain min-h-0">

            {activePopup === "products" && (
              <div className="grid grid-cols-2 gap-2">
                {categoryItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closePopup}
                    className="flex items-center gap-3 rounded-xl bg-[#F5F9F7] border border-[#EAF2EF] p-3 text-gray-700 hover:bg-[#EAF2EF] hover:text-[#0E6B66] transition-all"
                  >
                    <span className="text-lg text-[#0E6B66]">
                      {item.icon}
                    </span>
                    <span className="text-sm font-semibold">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {activePopup === "more" && (
              <div className="space-y-1">
                {moreItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closePopup}
                    className="flex items-center gap-3 p-3 rounded-xl text-gray-700 hover:bg-[#EAF2EF] hover:text-[#0E6B66] transition-all"
                  >
                    <span className="text-lg text-[#0E6B66]">
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Bottom Navbar */}
      <nav className="fixed bottom-0 left-0 w-full bg-[#0E6B66] border-t border-white/10 z-[60] lg:hidden">
        <div className="grid grid-cols-4 max-w-lg mx-auto">

          {navItems.map((item) => (
            item.href ? (
              <Link
                key={item.name}
                href={item.href}
                className="flex flex-col items-center justify-center py-2 text-white hover:bg-white/10 transition"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-[12px] font-semibold">
                  {item.name}
                </span>
              </Link>
            ) : (
              <button
                key={item.name}
                onClick={() => togglePopup("products")}
                className={`flex flex-col items-center justify-center py-2 text-white transition ${activePopup === "products"
                  ? "bg-white/20"
                  : "hover:bg-white/10"
                  }`}
              >
                <span className="text-xl">
                  {item.icon}
                </span>
                <span className="text-[12px] font-semibold">
                  {item.name}
                </span>
              </button>
            )
          ))}

          {/* More Button */}
          <button
            onClick={() => togglePopup("more")}
            className={`flex flex-col items-center justify-center py-2 text-white transition ${activePopup === "more"
              ? "bg-white/20"
              : "hover:bg-white/10"
              }`}
          >
            <span className={`text-xl transition-transform duration-300 ${activePopup === "more" ? "rotate-90" : ""
              }`}>
              {activePopup === "more" ? <HiX /> : <HiMenuAlt2 />}
            </span>

            <span className="text-[12px] font-semibold">
              আরো দেখুন
            </span>
          </button>

        </div>
      </nav>
    </>
  );
}
